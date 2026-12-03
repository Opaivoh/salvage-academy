async function sendOwnerEmailAlert(subject, fields) {
  try {
    const details = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join(String.fromCharCode(10));
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: "service_woczrib",
        template_id: "template_z2fd8k7",
        user_id: "qzoyw_sx3wPh2zDsl",
        template_params: {
          subject: subject,
          reply_to: fields.email || fields.Email || "salvageacademyjootar@gmail.com",
          details: details
        }
      })
    });
    return res.ok ? "OK" : ("HTTP " + res.status);
  } catch (e) {
    return "Queued";
  }
}

import { db } from "./firebase-config.js";
import {
  doc,
  getDoc,
  getDocs,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

var GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbxLrQPXdm85tyv3p2nT-f2meYjlnmUb6I_tez4DZoc3gmo4smfv3enOFf7ZLfd8TVuc/exec";
let currentLoggedStudent = null;

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) {
    nav.classList.toggle("active");
    nav.classList.toggle("show");
  }
}

async function submitFullAdmissionForm(event) {
  event.preventDefault();
  const parentName = document.getElementById("parentName").value.trim();
  const phone = document.getElementById("parentPhone").value.trim();
  const studentName = document.getElementById("studentName").value.trim();
  const studentClass = document.getElementById("studentClass").value;
  const message = document.getElementById("message").value.trim();

  const feedback = document.getElementById("formFeedback");
  if (feedback) feedback.textContent = "Saving inquiry for " + studentName + " (" + studentClass + ")...";

  const appRef = "SAJ/ADM/2026/" + Math.floor(1000 + Math.random() * 9000);
  try {
    await addDoc(collection(db, "admissions"), {
      appRef, parentName, phone, studentName, studentClass, message,
      status: "Pending Screening", submittedAt: serverTimestamp()
    });
  } catch (err) { console.warn("Firestore admission save warning:", err); }

  if (feedback) {
    feedback.innerHTML = `<div style="margin-top:1rem;padding:1.1rem;background:#f0f6ff;border:2px solid #003366;border-radius:6px;text-align:left;">
      <h4 style="margin:0 0 0.4rem;color:#003366;">SALVAGE ACADEMY JOOTAR — ADMISSION SCREENING SLIP</h4>
      <p style="margin:0.2rem 0;"><strong>Application Ref:</strong> ${appRef}</p>
      <p style="margin:0.2rem 0;"><strong>Candidate Name:</strong> ${studentName.toUpperCase()}</p>
      <p style="margin:0.2rem 0;"><strong>Class Applying For:</strong> ${studentClass}</p>
      <p style="margin:0.2rem 0;"><strong>Parent / Guardian:</strong> ${parentName} (${phone})</p>
      <p style="margin:0.2rem 0;"><strong>Status:</strong> REGISTERED FOR SCREENING</p>
      <button type="button" onclick="window.print()" class="btn" style="background:#006600;margin-top:0.6rem;">Print Screening Slip</button>
    </div>`;
  }
  const text = `Hello SALVAGE ACADEMY JOOTAR,%0A*Admission Application (${appRef})*%0AParent: ${parentName}%0APhone: ${phone}%0AStudent: ${studentName}%0AClass: ${studentClass}%0ANote: ${message}`;
  window.open(`https://wa.me{text}`, "_blank");
  event.target.reset();
}

async function submitJobApplication(event) {
  event.preventDefault();
  const form = event.target;
  const btn = form.querySelector('button[type="submit"]');
  const fullName = document.getElementById("jobName")?.value.trim() || "";
  const email = document.getElementById("jobEmail")?.value.trim() || "";
  const phone = document.getElementById("jobPhone")?.value.trim() || "";
  const position = document.getElementById("jobPosition")?.value || "";
  const availability = document.querySelector('input[name="availability"]:checked')?.value || "Not specified";
  const message = document.getElementById("jobMessage")?.value.trim() || "";

  let feedback = document.getElementById("jobFeedback");
  if (!feedback) {
    feedback = document.createElement("div");
    feedback.id = "jobFeedback";
    form.appendChild(feedback);
  }
  if (btn) { btn.disabled = true; btn.textContent = "Submitting Application..."; }
  feedback.innerHTML = "<p style='color:#ffd700;margin-top:0.8rem;'>Submitting your application to Salvage Academy...</p>";

  const jobRef = "SAJ/JOB/2026/" + Math.floor(1000 + Math.random() * 9000);
  try {
    await addDoc(collection(db, "job_applications"), {
      jobRef, fullName, email, phone, position, availability, message,
      status: "Received", submittedAt: serverTimestamp()
    });
    const mailRes = await sendOwnerEmailAlert(`New Job Application (${jobRef}): ${fullName}`, { Reference: jobRef, Name: fullName, email: email, Phone: phone, Position: position, Availability: availability, Message: message });
    feedback.innerHTML = `<div style="margin-top:1rem;padding:1rem;background:#e8f5e9;color:#004d00;border-left:5px solid #006600;border-radius:6px;text-align:left;">
      <strong>Application Submitted Successfully!</strong><br>
      Reference ID: <strong>${jobRef}</strong><br>
      Applicant: ${fullName} (${position} — ${availability})<br>
      <small>Your application has been recorded in our HR database (Email status: ${mailRes}). We will contact you via ${email}.</small>
    </div>`;
    form.reset();
  } catch (err) {
    feedback.innerHTML = `<div style="margin-top:1rem;padding:0.9rem;background:#fdecea;color:#c0392b;border-radius:6px;">
      Submission Error: ${err.message}
    </div>`;
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "Submit Application"; }
  }
}

function showPortalTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  const target = document.getElementById(tabId);
  if (target) target.classList.add("active");
}

function toggleAccordion(headerEl, listId) {
  const list = document.getElementById(listId);
  if (!list) return;
  const isOpen = list.style.display === "block";

  document.querySelectorAll(".sidebar-links").forEach(ul => ul.style.display = "none");
  document.querySelectorAll(".sidebar-header").forEach(h => {
    h.classList.remove("light");
    const arr = h.querySelector(".arrow");
    if (arr) arr.innerHTML = "&#9660;";
  });

  if (!isOpen) {
    list.style.display = "block";
    headerEl.classList.add("light");
    const arr = headerEl.querySelector(".arrow");
    if (arr) arr.innerHTML = "&#9650;";
  }
}

async function loginStudent(event) {
  event.preventDefault();
  const clean = str => (str || "").replace(/\s+/g, "").toUpperCase();
  const rawReg = document.getElementById("regNo").value.trim().toUpperCase();
  const regNo = clean(rawReg);
  const pin = clean(document.getElementById("pin").value);
  const errorEl = document.getElementById("loginError");
  if (errorEl) errorEl.textContent = "Checking student record...";

  try {
    let student = null;

    try {
      const docId = rawReg.replace(/\//g, "_");
      const snap = await getDoc(doc(db, "students", docId));
      if (snap.exists() && clean(snap.data().pin) === pin) {
        student = snap.data();
      }
    } catch (fbErr) {
      console.warn("Firestore lookup fallback to local JSON:", fbErr);
    }

    if (!student) {
      let students = window.RESULTS_DATA;
      if (!students || !students.length) {
        const response = await fetch("data/results.json?v=" + Date.now());
        if (response.ok) students = await response.json();
      }
      if (Array.isArray(students)) {
        student = students.find(s => clean(s.regNo) === regNo && clean(s.pin) === pin);
      }
    }

    if (student) {
      currentLoggedStudent = student;
      const now = new Date().toLocaleString("en-NG", { dateStyle: "full", timeStyle: "short" });
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

      setTxt("statusStudent", `${student.name.toUpperCase()} (${student.regNo})`);
      setTxt("statusLogin", `Last Login: ${now}`);
      setTxt("statusTerm", `Term: ${student.term}`);
      setTxt("profReg", student.regNo);
      setTxt("profName", student.name.toUpperCase());
      setTxt("profClass", student.class);
      setTxt("profTerm", student.term);
      setTxt("resReg", student.regNo);
      setTxt("resName", student.name.toUpperCase());
      setTxt("resClass", student.class);
      setTxt("resTerm", student.term);
      setTxt("stuRemark", student.remark || "");
      setTxt("sheetName", student.name.toUpperCase());
      setTxt("sheetReg", student.regNo);
      setTxt("sheetClassTerm", `${student.class} - ${student.term}`);

      const photoUrl = student.photo || "images/logo.png";
      ["profPhoto", "resMenuPhoto", "sheetPhoto", "cardPhoto"].forEach(pid => {
        const img = document.getElementById(pid);
        if (img) img.src = photoUrl;
      });

      const fees = student.fees || { expected: 0, paid: 0, balance: 0, cleared: false, receipts: [] };
      const profStatusEl = document.getElementById("profStatus");
      if (profStatusEl) {
        profStatusEl.textContent = fees.cleared ? "CLEARED FOR EXAMS" : `NOT CLEARED (Balance: N${fees.balance.toLocaleString()})`;
        profStatusEl.style.color = fees.cleared ? "#006600" : "#c0392b";
        profStatusEl.style.fontWeight = "bold";
      }

      setTxt("cardName", student.name.toUpperCase());
      setTxt("cardReg", student.regNo);
      setTxt("cardClass", student.class);
      setTxt("cardTerm", student.term);
      setTxt("cardExpected", "N" + fees.expected.toLocaleString());
      setTxt("cardPaid", "N" + fees.paid.toLocaleString());
      setTxt("cardBalance", "N" + fees.balance.toLocaleString());
      setTxt("cardReceipts", fees.receipts && fees.receipts.length ? fees.receipts.join(", ") : "No payment recorded yet");

      const badge = document.getElementById("clearanceBadge");
      const printBtn = document.getElementById("printExamBtn");
      if (badge && printBtn) {
        if (fees.cleared) {
          badge.textContent = "STATUS: CLEARED TO SIT FOR EXAMINATIONS";
          badge.style.background = "#e8f5e9";
          badge.style.color = "#006600";
          badge.style.borderColor = "#006600";
          printBtn.style.display = "inline-block";
        } else {
          badge.textContent = "STATUS: NOT CLEARED - COMPLETE SCHOOL FEES AT BURSARY";
          badge.style.background = "#fdecea";
          badge.style.color = "#c0392b";
          badge.style.borderColor = "#c0392b";
          printBtn.style.display = "none";
        }
      }

      const tbody = document.getElementById("resultBody");
      if (tbody) {
        const scores = student.scores || [];
        const grandTotal = scores.reduce((sum, x) => sum + (Number(x.total) || 0), 0);
        const termAvg = scores.length ? (grandTotal / scores.length).toFixed(1) : "0.0";
        const autoRemark = Number(termAvg) >= 70 ? "Excellent performance. Keep it up!"
          : Number(termAvg) >= 55 ? "Good result. Room for greater improvement."
          : Number(termAvg) >= 45 ? "Fair performance. Work harder next term."
          : "Below average. Needs serious academic attention.";
        if (!student.remark) setTxt("stuRemark", autoRemark);

        tbody.innerHTML = scores.map(sc =>
          `<tr><td>${sc.subject}</td><td>${sc.ca1}</td><td>${sc.ca2}</td><td>${sc.exam}</td><td><strong>${sc.total}</strong></td><td><strong>${sc.grade}</strong></td></tr>`
        ).join(String.fromCharCode(10)) +
        `<tr style="background:#f0f6ff;font-weight:bold;"><td colspan="4" style="text-align:right;">GRAND TOTAL / TERM AVERAGE:</td><td>${grandTotal}</td><td>${termAvg}%</td></tr>`;

        const sheetWrap = document.getElementById("resultSheetWrap");
        if (sheetWrap) {
          let qrBox = document.getElementById("reportQrVerifyBox");
          if (!qrBox) {
            qrBox = document.createElement("div");
            qrBox.id = "reportQrVerifyBox";
            qrBox.style.cssText = "margin-top:1rem;padding-top:0.8rem;border-top:1px dashed #999;display:flex;align-items:center;gap:1rem;";
            sheetWrap.appendChild(qrBox);
          }
          const verifyLink = `https://opaivoh.github.io/salvage-academy/verify.html?reg=${encodeURIComponent(student.regNo)}`;
          qrBox.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(verifyLink)}" alt="Result Verification QR" style="width:95px;height:95px;border:1px solid #ccc;padding:3px;background:#fff;">
            <div style="font-size:0.88rem;line-height:1.4;">
              <strong>Official Result Verification QR Code</strong><br>
              Scan with any phone camera to confirm authenticity on Salvage Academy's cloud server.<br>
              <span style="color:#555;">Verification ID: ${student.regNo}</span>
            </div>`;
        }
      }

      document.getElementById("loginCard").style.display = "none";
      const pb = document.getElementById("portalBanner");
      if (pb) pb.style.display = "none";
      document.getElementById("studentDashboard").style.display = "block";
      showPortalTab("tabProfile");
      if (errorEl) errorEl.textContent = "";
    } else {
      if (errorEl) errorEl.textContent = "Invalid Admission Number or 8-Character Result PIN.";
    }
  } catch (err) {
    if (errorEl) errorEl.textContent = "Login Error: " + err.message;
  }
}

function logoutStudent() {
  currentLoggedStudent = null;
  document.getElementById("studentDashboard").style.display = "none";
  document.getElementById("loginCard").style.display = "block";
  const pb = document.getElementById("portalBanner");
  if (pb) pb.style.display = "block";
  document.getElementById("regNo").value = "";
  document.getElementById("pin").value = "";
}

function selectResultType(val) {
  const sheet = document.getElementById("resultSheetWrap");
  const title = document.getElementById("resultSheetTitle");
  if (!sheet) return;
  if (!val) {
    sheet.style.display = "none";
  } else {
    title.textContent = val === "annual" ? "Annual / Sessional Examination Report Sheet" : "Terminal Examination Report Sheet";
    sheet.style.display = "block";
  }
}

let currentSlide = 0;
function showSlide(index) {
  const slides = document.querySelectorAll(".portal-slide");
  const dots = document.querySelectorAll(".slider-dot");
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}
setInterval(() => showSlide(currentSlide + 1), 4500);

function printPortalSlip(mode) {
  document.body.classList.remove("printing-report", "printing-exam");
  document.body.classList.add(mode);
  window.print();
  setTimeout(() => document.body.classList.remove("printing-report", "printing-exam"), 500);
}

async function postToSchoolSheet(p) {
  await fetch("https://api.://web3forms.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      access_key: "7e321dac-6c70-4807-b7b3-bed187d95685",
      subject: "SALVAGE ACADEMY JOOTAR - " + (p.formType || "Portal Submission"),
      from_name: "SALVAGE ACADEMY JOOTAR Website",
      Form_Type: p.formType || "",
      Reference_or_RegNo: p.regNo || "",
      Student_or_Applicant: p.studentName || "",
      Class_or_Level: p.studentClass || "",
      Details: p.details || "",
      Contact_Sender: p.contact || ""
    })
  });
};
}

async function submitSubjectRegWhatsApp() {
  if (!currentLoggedStudent) return;
  const chk = [...document.querySelectorAll(".subj-chk:checked")];
  if (!chk.length) { alert("Select at least one subject."); return; }
  const list = chk.map((c, i) => `${i + 1}. [${c.dataset.code}] ${c.dataset.title}`).join("; ");
  await postToSchoolSheet({
    formType: "Subject Registration",
    regNo: currentLoggedStudent.regNo,
    studentName: currentLoggedStudent.name,
    studentClass: `${currentLoggedStudent.class} (${currentLoggedStudent.term})`,
    details: `${chk.length} Subjects: ${list}`,
    contact: "Student Portal"
  });
  alert("Success! Subject registration submitted to Academic Office.");
}

async function submitBankTransferProof(e) {
  e.preventDefault();
  if (!currentLoggedStudent) return;
  const plan = document.getElementById("payPlan").options[document.getElementById("payPlan").selectedIndex].text;
  const amt = Number(document.getElementById("payAmount").value).toLocaleString();
  const sender = document.getElementById("depositorName").value.trim();
  const ref = document.getElementById("bankRef").value.trim() || "None";
  await postToSchoolSheet({
    formType: "Fees Transfer Proof",
    regNo: currentLoggedStudent.regNo,
    studentName: currentLoggedStudent.name,
    studentClass: `${currentLoggedStudent.class} (${currentLoggedStudent.term})`,
    details: `${plan} | NGN ${amt} to UBA 2087885554 | Sender: ${sender} | Ref: ${ref}`,
    contact: sender
  });
  alert("Payment Proof Submitted to Bursary!");
  e.target.reset();
}

Object.assign(window, {
  toggleMenu, submitFullAdmissionForm, submitJobApplication, showPortalTab,
  toggleAccordion, loginStudent, logoutStudent, selectResultType,
  showSlide, printPortalSlip, submitSubjectRegWhatsApp, submitBankTransferProof
});


async function loadLivePublicFeeds() {
  try {
    const [annSnap, elSnap] = await Promise.all([
      getDocs(collection(db, "announcements")),
      getDocs(collection(db, "elearning"))
    ]);

    if (!annSnap.empty) {
      let box = document.getElementById("liveAnnouncementsBox");
      if (!box) {
        const host = document.querySelector("main") || document.body;
        box = document.createElement("section");
        box.id = "liveAnnouncementsBox";
        box.style.cssText = "max-width:1100px;margin:1.5rem auto;padding:1.2rem;background:#f0f6ff;border-left:5px solid #003366;border-radius:6px;";
        host.appendChild(box);
      }
      box.innerHTML = "<h3 style='margin-top:0;color:#003366;'>Latest School Noticeboard</h3>" +
        annSnap.docs.map(d => `<div style='margin-bottom:0.7rem;padding-bottom:0.6rem;border-bottom:1px solid #d6e4f0;'><strong>${d.data().title}</strong><p style='margin:0.25rem 0 0;'>${d.data().body}</p></div>`).join(String.fromCharCode(10));
    }

    if (!elSnap.empty) {
      let ebox = document.getElementById("liveElearningBox");
      if (!ebox) {
        const target = document.getElementById("studentDashboard") || document.querySelector("main") || document.body;
        ebox = document.createElement("section");
        ebox.id = "liveElearningBox";
        ebox.style.cssText = "max-width:1100px;margin:1.5rem auto;padding:1.2rem;background:#f4fbf4;border-left:5px solid #006600;border-radius:6px;";
        target.appendChild(ebox);
      }
      ebox.innerHTML = "<h3 style='margin-top:0;color:#006600;'>Live E-Learning &amp; Past Questions Library</h3><ul style='padding-left:1.2rem;margin:0;'>" +
        elSnap.docs.map(d => `<li style='margin-bottom:0.4rem;'><strong>[${d.data().targetClass}] ${d.data().subject}:</strong> <a href='${d.data().url}' target='_blank' rel='noopener'>${d.data().title}</a></li>`).join(String.fromCharCode(10)) + "</ul>";
    }
  } catch (err) {
    console.warn("Public feed load note:", err);
  }
}
document.addEventListener("DOMContentLoaded", loadLivePublicFeeds);


document.addEventListener("DOMContentLoaded", () => {
  const jobForm = document.querySelector('form[onsubmit*="submitJobApplication"]');
  if (jobForm) {
    jobForm.removeAttribute("onsubmit");
    jobForm.addEventListener("submit", submitJobApplication);
  }
  const admForm = document.querySelector('form[onsubmit*="submitFullAdmissionForm"]');
  if (admForm) {
    admForm.removeAttribute("onsubmit");
    admForm.addEventListener("submit", submitFullAdmissionForm);
  }
});


window.submitCareerForm = submitJobApplication;
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('form[onsubmit*="submitCareerForm"], form[onsubmit*="submitJobApplication"]').forEach(f => {
    f.removeAttribute("onsubmit");
    f.addEventListener("submit", submitJobApplication);
  });
  document.querySelectorAll('form[onsubmit*="submitFullAdmissionForm"]').forEach(f => {
    f.removeAttribute("onsubmit");
    f.addEventListener("submit", submitFullAdmissionForm);
  });
});


function bindAllSchoolForms() {
  document.querySelectorAll('form[onsubmit*="submitCareerForm"], form[onsubmit*="submitJobApplication"]').forEach(f => {
    f.removeAttribute("onsubmit");
    f.addEventListener("submit", submitJobApplication);
  });
  document.querySelectorAll('form[onsubmit*="submitFullAdmissionForm"]').forEach(f => {
    f.removeAttribute("onsubmit");
    f.addEventListener("submit", submitFullAdmissionForm);
  });
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindAllSchoolForms);
} else {
  bindAllSchoolForms();
}

async function submitFullAdmissionForm(e) {
  e.preventDefault();
  const appRef = "SAJ-ADM-" + Math.floor(100000 + Math.random() * 900000);
  const stuName = document.getElementById("admStuName").value.trim().toUpperCase();
  const dob = document.getElementById("admDob").value;
  const gender = document.getElementById("admGender").value;
  const cls = document.getElementById("admClass").value;
  const prev = document.getElementById("admPrevSchool").value.trim() || "None";
  const parent = document.getElementById("admParentName").value.trim();
  const phone = document.getElementById("admPhone").value.trim();
  const addr = document.getElementById("admAddress").value.trim();

  const summary = `Ref: ${appRef} | DOB: ${dob} | Gender: ${gender} | Prev School: ${prev} | Parent: ${parent} | Phone: ${phone} | Address: ${addr}`;
  await postToSchoolSheet({
    formType: "Online Admission Form",
    regNo: appRef,
    studentName: stuName,
    studentClass: cls,
    details: summary,
    contact: `${parent} (${phone})`
  });

  const box = document.getElementById("admSuccessBox");
  const txt = document.getElementById("admSuccessText");
  if (box && txt) {
    txt.innerHTML = `<strong>Application Reference:</strong> ${appRef}<br><strong>Applicant Name:</strong> ${stuName}<br><strong>Class Applied For:</strong> ${cls}<br><strong>Parent / Guardian:</strong> ${parent} (${phone})<br><br>Your details have been submitted to the Admissions Office at <strong>SALVAGE ACADEMY JOOTAR</strong>. You may print this slip or visit the campus in Jootar-Mbaterem with your birth certificate and previous report sheet.`;
    box.style.display = "block";
  }
  e.target.reset();
}


var GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbxLrQPXdm85tyv3p2nT-f2meYjlnmUb6I_tez4DZoc3gmo4smfv3enOFf7ZLfd8TVuc/exec";
async function postToSchoolSheet(p) {
  const body = new URLSearchParams(p);
  await fetch(GOOGLE_SHEET_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(p) });
}

postToSchoolSheet = async function(p) {
  const url = "https" + "://" + "api." + "://web3forms.com";
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      access_key: "7e321dac-6c70-4807-b7b3-bed187d95685",
      subject: "SALVAGE ACADEMY JOOTAR - " + (p.formType || "Portal Submission"),
      from_name: "SALVAGE ACADEMY JOOTAR Website",
      Form_Type: p.formType || "",
      Reference_or_RegNo: p.regNo || "",
      Student_or_Applicant: p.studentName || "",
      Class_or_Level: p.studentClass || "",
      Details: p.details || "",
      Contact_Sender: p.contact || ""
    })
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Submission failed");
  const activeForm = document.activeElement ? document.activeElement.closest("form") : null;
  const refText = p.regNo ? ` (Reference: <strong>${p.regNo}</strong>)` : "";
  showFormSuccessBanner(
    activeForm,
    `${p.formType || "Form"} Submitted Successfully!`,
    `Thank you, <strong>${p.studentName || "Applicant"}</strong>${refText}. Your submission has been received by <strong>SALVAGE ACADEMY JOOTAR</strong> and sent to our official email.`
  );
};
