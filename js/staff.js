import { auth, db } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const STAFF_ROLES = {
  "PRINCIPAL": "Principal",
  "ADMIN": "School Administrator",
  "EXAMS": "Examination Officer",
  "EXAM": "Examination Officer",
  "BURSAR": "School Bursary",
  "ORSONGOA": "Super Administrator",
  "STAFF01": "Subject Teacher"
};

let LIVE_STUDENTS = [];
let INBOX_ITEMS = [];

async function loginStaff(e) {
  e.preventDefault();
  const rawId = document.getElementById("staffId").value.replace(/\s+/g, "");
  const pass = document.getElementById("staffPass").value.trim();
  const err = document.getElementById("staffError");

  err.textContent = "Signing in securely...";
  err.style.display = "block";

  const email = rawId.includes("@") ? rawId.toLowerCase() : `${rawId.toLowerCase()}@salvageacademy.ng`;

  try {
    await signInWithEmailAndPassword(auth, email, pass);
    err.style.display = "none";
    const staffKey = email.split("@")[0].toUpperCase();
    const role = STAFF_ROLES[staffKey] || "Authorized Staff";
    sessionStorage.setItem("saj_staff_user", `${staffKey} (${role})`);
    await showStaffWorkspace();
  } catch (error) {
    err.textContent = "Login failed: " + (error.code || error.message);
    err.style.display = "block";
  }
}

async function showStaffWorkspace() {
  const user = auth.currentUser;
  if (!user) return;

  const staffKey = user.email.split("@")[0].toUpperCase();
  const role = STAFF_ROLES[staffKey] || "Authorized Staff";
  const label = sessionStorage.getItem("saj_staff_user") || `${staffKey} (${role})`;

  document.getElementById("staffLoginCard").style.display = "none";
  document.getElementById("staffWorkspace").style.display = "block";
  document.getElementById("loggedStaffLabel").textContent = label;

  try {
    const snap = await getDocs(collection(db, "students"));
    LIVE_STUDENTS = snap.docs.map(d => d.data());
  } catch (err) {
    console.warn("Firestore roster fetch fallback:", err);
  }
  if (!LIVE_STUDENTS.length) {
    LIVE_STUDENTS = window.RESULTS_DATA || [];
  }

  const classes = [...new Set(LIVE_STUDENTS.map(s => s.class))].sort();
  document.getElementById("entryClassSelect").innerHTML = classes.map(c => `<option value="${c}">${c}</option>`).join("");
  document.getElementById("rosterClassFilter").innerHTML =
    `<option value="ALL">All Classes (${LIVE_STUDENTS.length})</option>` +
    classes.map(c => `<option value="${c}">${c}</option>`).join("");

  loadScoreEntryRows();
  renderStaffRoster();
  await loadStaffInbox();
  await loadStaffCMS();
}

async function loadStaffInbox() {
  const tbody = document.getElementById("staffInboxBody");
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">Loading live submissions...</td></tr>`;

  try {
    const [admSnap, portSnap, jobSnap] = await Promise.all([
      getDocs(collection(db, "admissions")),
      getDocs(collection(db, "portal_submissions")),
      getDocs(collection(db, "job_applications"))
    ]);

    const items = [];
    admSnap.forEach(d => {
      const v = d.data();
      items.push({
        id: d.id, col: "admissions", type: "Admission",
        who: `${v.studentName || "-"} (Parent: ${v.parentName || "-"})`,
        target: v.studentClass || "-",
        details: `Phone: ${v.phone || "-"} | Note: ${v.message || "-"}`,
        status: v.status || "Pending",
        ts: v.submittedAt?.seconds || 0
      });
    });
    portSnap.forEach(d => {
      const v = d.data();
      items.push({
        id: d.id, col: "portal_submissions", type: v.formType || "Portal Submission",
        who: `${v.studentName || "-"} (${v.regNo || "-"})`,
        target: v.studentClass || "-",
        details: `${v.details || "-"} (By: ${v.contact || "-"})`,
        status: v.status || "Pending",
        ts: v.submittedAt?.seconds || 0
      });
    });
    jobSnap.forEach(d => {
      const v = d.data();
      items.push({
        id: d.id, col: "job_applications", type: "Job Application",
        who: v.fullName || "-",
        target: `${v.position || "-"} (${v.availability || "-"})`,
        phone: v.phone || "",
        details: `Email: <a href="mailto:${v.email || ""}?subject=Salvage%20Academy%20Jootar%20-%20Job%20Application">${v.email || "-"}</a> | Phone: ${v.phone || "-"} | ${v.message || "-"}`,
        status: v.status || "Received",
        ts: v.submittedAt?.seconds || 0
      });
    });

    items.sort((a, b) => b.ts - a.ts);
    INBOX_ITEMS = items;
    renderStaffInbox();
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="6" style="color:#c0392b;">Error loading inbox: ${err.message}</td></tr>`;
  }
}

function renderStaffInbox() {
  const tbody = document.getElementById("staffInboxBody");
  if (!tbody) return;
  const filter = document.getElementById("inboxFilter")?.value || "ALL";
  const rows = INBOX_ITEMS.filter(it => filter === "ALL" || it.type === filter);

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No submissions found in this category.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(it => {
    const done = it.status.startsWith("Approved") || it.status === "Reviewed";
    const btnLabel = it.type === "Fees Transfer Proof" ? "Verify & Issue Receipt" : it.type === "Admission" ? "Approve Screening" : "Mark Reviewed";
    return `<tr>
      <td><strong>${it.type}</strong></td>
      <td>${it.who}</td>
      <td>${it.target}</td>
      <td>${it.details}</td>
      <td style="font-weight:bold;color:${done ? '#006600' : '#d35400'};">${it.status}</td>
      <td>${it.phone ? `<button class="btn" style="padding:0.3rem 0.6rem;margin:0 0 0.3rem 0;background:#128C7E;" onclick="replyWhatsAppApplicant('${it.who.replace(/'/g,"")}','${it.phone}','${it.target.replace(/'/g,"")}')">WhatsApp</button><br>` : ""}${done ? "Verified" : `<button class="btn" style="padding:0.3rem 0.6rem;margin:0;background:#006600;" onclick="markInboxReviewed('${it.col}','${it.id}','${it.type}')">${btnLabel}</button>`}</td>
    </tr>`;
  }).join("");
}

async function markInboxReviewed(colName, docId, itemType) {
  try {
    const staffUser = sessionStorage.getItem("saj_staff_user") || "Staff";
    const newStatus = itemType === "Fees Transfer Proof"
      ? `Approved (Receipt #SAJ-${Math.floor(10000 + Math.random() * 90000)})`
      : itemType === "Admission" ? "Approved for Screening" : "Reviewed";
    await updateDoc(doc(db, colName, docId), { status: newStatus, verifiedBy: staffUser });
    const item = INBOX_ITEMS.find(x => x.col === colName && x.id === docId);
    if (item) item.status = newStatus;
    renderStaffInbox();
  } catch (err) {
    alert("Could not update status: " + err.message);
  }
}

async function logoutStaff() {
  sessionStorage.removeItem("saj_staff_user");
  await signOut(auth);
  location.reload();
}

function openStaffTab(id, btn) {
  document.querySelectorAll(".staff-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".staff-tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  btn.classList.add("active");
}

function calcGrade(t) {
  return t >= 75 ? "A1" : t >= 70 ? "B2" : t >= 65 ? "B3" : t >= 60 ? "C4" : t >= 55 ? "C5" : t >= 50 ? "C6" : t >= 45 ? "D7" : t >= 40 ? "E8" : "F9";
}

function loadScoreEntryRows() {
  const cls = document.getElementById("entryClassSelect").value;
  const rows = LIVE_STUDENTS.filter(s => s.class === cls);
  document.getElementById("scoreEntryBody").innerHTML = rows.map((s, i) =>
    `<tr data-reg="${s.regNo}" data-name="${s.name}"><td>${i + 1}</td><td>${s.regNo}</td><td>${s.name}</td><td><input type="number" min="0" max="20" class="score-input ca1" oninput="recalcRow(this)"></td><td><input type="number" min="0" max="20" class="score-input ca2" oninput="recalcRow(this)"></td><td><input type="number" min="0" max="60" class="score-input exam" oninput="recalcRow(this)"></td><td class="row-total" style="font-weight:bold;">0</td><td class="row-grade" style="font-weight:bold;">-</td></tr>`
  ).join("");
}

function recalcRow(inp) {
  const tr = inp.closest("tr");
  const tot = (Number(tr.querySelector(".ca1").value) || 0) +
              (Number(tr.querySelector(".ca2").value) || 0) +
              (Number(tr.querySelector(".exam").value) || 0);
  tr.querySelector(".row-total").textContent = tot;
  tr.querySelector(".row-grade").textContent = calcGrade(tot);
}

function exportScoresCSV() {
  const cls = document.getElementById("entryClassSelect").value;
  const subj = document.getElementById("entrySubject").value.trim() || "Subject";
  const rows = [["AdmissionNo", "StudentName", "Class", "Subject", "CA1", "CA2", "Exam", "Total", "Grade"]];
  document.querySelectorAll("#scoreEntryBody tr").forEach(tr => rows.push([
    tr.dataset.reg, `"${tr.dataset.name}"`, cls, `"${subj}"`,
    tr.querySelector(".ca1").value || 0, tr.querySelector(".ca2").value || 0,
    tr.querySelector(".exam").value || 0, tr.querySelector(".row-total").textContent,
    tr.querySelector(".row-grade").textContent
  ]));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([rows.map(r => r.join(",")).join("\n")], { type: "text/csv" }));
  a.download = `${cls}_${subj}_Scores.csv`.replace(/\s+/g, "_");
  a.click();
}

function sendScoresWhatsApp() {
  const cls = document.getElementById("entryClassSelect").value;
  const subj = document.getElementById("entrySubject").value.trim() || "Subject";
  let lines = [`SALVAGE ACADEMY JOOTAR - SCORES`, `Class: ${cls} | Subject: ${subj}`, `By: ${sessionStorage.getItem("saj_staff_user")}`];
  document.querySelectorAll("#scoreEntryBody tr").forEach(tr => {
    const t = tr.querySelector(".row-total").textContent;
    if (Number(t) > 0) {
      lines.push(`${tr.dataset.reg}: CA1=${tr.querySelector(".ca1").value || 0}, CA2=${tr.querySelector(".ca2").value || 0}, Exam=${tr.querySelector(".exam").value || 0} => ${t} (${tr.querySelector(".row-grade").textContent})`);
    }
  });
  window.open("https://wa.me/" + encodeURIComponent(lines.join("\n")), "_blank");
}

function renderStaffRoster() {
  const f = document.getElementById("rosterClassFilter").value;
  const rows = LIVE_STUDENTS.filter(s => f === "ALL" || s.class === f);
  document.getElementById("staffRosterBody").innerHTML = rows.map((s, i) => {
    const bal = (s.fees && Number(s.fees.balance)) || 0;
    return `<tr><td>${i + 1}</td><td>${s.regNo}</td><td>${s.name}</td><td>${s.class}</td><td>${s.average || "-"}</td><td>N${bal.toLocaleString()}</td><td style="font-weight:bold;color:${bal <= 0 ? '#006600' : '#c0392b'};">${bal <= 0 ? 'CLEARED' : 'OWING'}</td></tr>`;
  }).join("");
}

onAuthStateChanged(auth, user => {
  if (user) showStaffWorkspace();
});


async function submitScoresCloud() {
  const cls = document.getElementById("entryClassSelect").value;
  const subj = document.getElementById("entrySubject").value.trim();
  if (!subj) {
    alert("Please enter the Subject Name before submitting scores.");
    return;
  }
  const entries = [];
  document.querySelectorAll("#scoreEntryBody tr").forEach(tr => {
    const ca1 = Number(tr.querySelector(".ca1").value) || 0;
    const ca2 = Number(tr.querySelector(".ca2").value) || 0;
    const exam = Number(tr.querySelector(".exam").value) || 0;
    const tot = ca1 + ca2 + exam;
    if (tot > 0) {
      entries.push(`${tr.dataset.reg} (${tr.dataset.name}): CA1=${ca1}, CA2=${ca2}, Exam=${exam} => ${tot} [${tr.querySelector(".row-grade").textContent}]`);
    }
  });
  if (!entries.length) {
    alert("Enter at least one student's score before submitting.");
    return;
  }
  try {
    const staffUser = sessionStorage.getItem("saj_staff_user") || auth.currentUser?.email || "Staff";
    await addDoc(collection(db, "portal_submissions"), {
      formType: "Score Submission",
      regNo: cls,
      studentName: `${subj} (${entries.length} Students)`,
      studentClass: cls,
      details: entries.join(" | "),
      contact: staffUser,
      status: "Pending",
      submittedAt: serverTimestamp()
    });
    alert(`Success! ${entries.length} ${subj} scores for ${cls} sent to Exam Office Inbox.`);
    await loadStaffInbox();
  await loadStaffCMS();
  } catch (err) {
    alert("Cloud submit failed: " + err.message);
  }
}


async function publishAnnouncement(e) {
  e.preventDefault();
  const title = document.getElementById("annTitle").value.trim();
  const body = document.getElementById("annBody").value.trim();
  const by = sessionStorage.getItem("saj_staff_user") || "School Management";
  await addDoc(collection(db, "announcements"), { title, body, by, createdAt: serverTimestamp() });
  e.target.reset();
  alert("Announcement published live!");
  await loadStaffCMS();
}

async function publishElearning(e) {
  e.preventDefault();
  const targetClass = document.getElementById("elClass").value;
  const subject = document.getElementById("elSubject").value.trim();
  const title = document.getElementById("elTitle").value.trim();
  const url = document.getElementById("elUrl").value.trim();
  const by = sessionStorage.getItem("saj_staff_user") || "Teacher";
  await addDoc(collection(db, "elearning"), { targetClass, subject, title, url, by, createdAt: serverTimestamp() });
  e.target.reset();
  alert("E-Learning material added live!");
  await loadStaffCMS();
}

async function deleteCMSItem(colName, docId) {
  if (!confirm("Delete this item?")) return;
  await deleteDoc(doc(db, colName, docId));
  await loadStaffCMS();
}

async function loadStaffCMS() {
  const annBox = document.getElementById("staffAnnList");
  const elBox = document.getElementById("staffElList");
  if (!annBox || !elBox) return;

  const [annSnap, elSnap] = await Promise.all([
    getDocs(collection(db, "announcements")),
    getDocs(collection(db, "elearning"))
  ]);

  annBox.innerHTML = annSnap.empty ? "<p>No announcements posted yet.</p>" : annSnap.docs.map(d => {
    const v = d.data();
    return `<div style="border-left:4px solid #003366;background:#fff;padding:0.7rem;margin-bottom:0.5rem;display:flex;justify-content:space-between;align-items:center;">
      <div><strong>${v.title}</strong><br><small>${v.body}</small></div>
      <button class="btn" style="background:#c0392b;padding:0.3rem 0.6rem;margin:0;" onclick="deleteCMSItem('announcements','${d.id}')">Delete</button>
    </div>`;
  }).join("");

  elBox.innerHTML = elSnap.empty ? "<p>No e-learning links added yet.</p>" : elSnap.docs.map(d => {
    const v = d.data();
    return `<div style="border-left:4px solid #006600;background:#fff;padding:0.7rem;margin-bottom:0.5rem;display:flex;justify-content:space-between;align-items:center;">
      <div><strong>[${v.targetClass}] ${v.subject}:</strong> <a href="${v.url}" target="_blank">${v.title}</a></div>
      <button class="btn" style="background:#c0392b;padding:0.3rem 0.6rem;margin:0;" onclick="deleteCMSItem('elearning','${d.id}')">Delete</button>
    </div>`;
  }).join("");
}


function replyWhatsAppApplicant(name, phone, target) {
  let clean = (phone || "").replace(/\D/g, "");
  if (clean.startsWith("0") && clean.length === 11) clean = "234" + clean.slice(1);
  if (!clean) { alert("No phone number provided for this applicant."); return; }
  const msg = `Hello ${name}, thank you for contacting SALVAGE ACADEMY JOOTAR regarding ${target}. We have received your submission and would like to invite you for the next stage.`;
  window.open("https://wa.me/" + clean + "?text=" + encodeURIComponent(msg), "_blank");
}

Object.assign(window, {
  replyWhatsAppApplicant,
  publishAnnouncement, publishElearning, deleteCMSItem, loadStaffCMS,
  submitScoresCloud,
  loginStaff, logoutStaff, openStaffTab, loadScoreEntryRows,
  recalcRow, exportScoresCSV, sendScoresWhatsApp, renderStaffRoster,
  loadStaffInbox, renderStaffInbox, markInboxReviewed
});


document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#staffLoginCard form");
  if (form) {
    form.removeAttribute("onsubmit");
    form.addEventListener("submit", loginStaff);
  }
});
