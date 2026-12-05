import { auth, db } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  collection,
  getDocs,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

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
    const staffKey = email.split("@").toUpperCase();
    const role = STAFF_ROLES[staffKey] || "Authorized Staff";
    sessionStorage.setItem("saj_staff_user", `${staffKey} (${role})`);
    await showStaffWorkspace();
  } catch (error) {
    err.textContent = "Invalid Staff ID/Email or Password.";
    err.style.display = "block";
  }
}

async function showStaffWorkspace() {
  const user = auth.currentUser;
  if (!user) return;

  const staffKey = user.email.split("@").toUpperCase();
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
        details: `Email: ${v.email || "-"} | ${v.message || "-"}`,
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
    const done = it.status === "Reviewed";
    return `<tr>
      <td><strong>${it.type}</strong></td>
      <td>${it.who}</td>
      <td>${it.target}</td>
      <td>${it.details}</td>
      <td style="font-weight:bold;color:${done ? '#006600' : '#d35400'};">${it.status}</td>
      <td>${done ? "Done" : `<button class="btn" style="padding:0.3rem 0.6rem;margin:0;background:#006600;" onclick="markInboxReviewed('${it.col}','${it.id}')">Mark Reviewed</button>`}</td>
    </tr>`;
  }).join("");
}

async function markInboxReviewed(colName, docId) {
  try {
    await updateDoc(doc(db, colName, docId), { status: "Reviewed" });
    const item = INBOX_ITEMS.find(x => x.col === colName && x.id === docId);
    if (item) item.status = "Reviewed";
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
  window.open("https://wa.me" + encodeURIComponent(lines.join("\n")), "_blank");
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

Object.assign(window, {
  loginStaff, logoutStaff, openStaffTab, loadScoreEntryRows,
  recalcRow, exportScoresCSV, sendScoresWhatsApp, renderStaffRoster,
  loadStaffInbox, renderStaffInbox, markInboxReviewed
});


async function loadCbtInboxResults() {
  const tbody = document.getElementById("cbtInboxBody");
  if (!tbody) return;
  try {
    const snap = await getDocs(collection(db, "cbt_results"));
    const rows = [];
    snap.forEach(d => rows.push(d.data()));
    rows.sort((a, b) => ((b.submittedAt && b.submittedAt.seconds) || 0) - ((a.submittedAt && a.submittedAt.seconds) || 0));
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="8">No CBT or Common Entrance exams submitted yet.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map((r, i) => {
      const dt = r.submittedAt && r.submittedAt.toDate ? r.submittedAt.toDate().toLocaleString() : "Recent";
      const ok = r.passed || Number(r.percentage) >= 50;
      return `<tr>
        <td>${i + 1}</td>
        <td>${dt}</td>
        <td><strong>${r.candidateName || "-"}</strong></td>
        <td>${r.regOrAppNo || "NEW INTAKE"}</td>
        <td>${r.examTitle || "-"}</td>
        <td>${r.score || 0} / ${r.totalQuestions || 0}</td>
        <td><strong>${r.percentage || 0}%</strong></td>
        <td style="font-weight:bold; color:${ok ? '#006600' : '#c0392b'};">${ok ? 'PASSED' : 'BELOW CUTOFF'}</td>
      </tr>`;
    }).join("");
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="8" style="color:#c0392b;">Unable to load CBT results (check Firestore rules for cbt_results).</td></tr>';
  }
}

window.addEventListener('DOMContentLoaded', () => setTimeout(loadCbtInboxResults, 1200));

window.loginStaff = loginStaff;
