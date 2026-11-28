function toggleMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) nav.classList.toggle("active");
}

function submitAdmissionForm(event) {
  event.preventDefault();
  const parentName = document.getElementById("parentName").value;
  const phone = document.getElementById("parentPhone").value;
  const studentName = document.getElementById("studentName").value;
  const studentClass = document.getElementById("studentClass").value;
  const message = document.getElementById("message").value;

  document.getElementById("formFeedback").textContent =
    "Inquiry prepared for " + studentName + " (" + studentClass + "). Redirecting to WhatsApp...";

  const text = `Hello SALVAGE ACADEMY JOOTAR,%0A*Admission Inquiry*%0AParent: ${parentName}%0APhone: ${phone}%0AStudent: ${studentName}%0AClass Applying For: ${studentClass}%0ANote: ${message}`;
  window.open(`https://wa.me{text}`, "_blank");
}

function submitJobApplication(event) {
  event.preventDefault();
  const fullName = document.getElementById("jobName").value.trim();
  const email = document.getElementById("jobEmail").value.trim();
  const position = document.getElementById("jobPosition").value;
  const availability = document.querySelector('input[name="availability"]:checked')?.value || "Not specified";
  const message = document.getElementById("jobMessage").value.trim();

  document.getElementById("jobFeedback").textContent =
    "Application prepared for " + fullName + ". Redirecting to school WhatsApp...";

  const text = `Hello SALVAGE ACADEMY JOOTAR,%0A*Job Application*%0AName: ${fullName}%0AEmail: ${email}%0APosition: ${position}%0AAvailability: ${availability}%0AMessage: ${message}`;
  window.open(`https://wa.me{text}`, "_blank");
  event.target.reset();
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
  const regNo = clean(document.getElementById("regNo").value);
  const pin = clean(document.getElementById("pin").value);
  const errorEl = document.getElementById("loginError");

  try {
    let students = window.RESULTS_DATA;
    if (!students || !students.length) {
      const response = await fetch("data/results.json?v=" + Date.now());
      students = await response.json();
    }

    const student = students.find(s => clean(s.regNo) === regNo && clean(s.pin) === pin);

    if (student) {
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
      setTxt("sheetClassTerm", `${student.class} — ${student.term}`);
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
      setTxt("cardReceipts", fees.receipts.length ? fees.receipts.join(", ") : "No payment recorded yet");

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
        tbody.innerHTML = (student.scores || []).map(sc =>
          `<tr><td>${sc.subject}</td><td>${sc.ca1}</td><td>${sc.ca2}</td><td>${sc.exam}</td><td><strong>${sc.total}</strong></td><td><strong>${sc.grade}</strong></td></tr>`
        ).join("");
      }

      document.getElementById("loginCard").style.display = "none"; const pb = document.getElementById("portalBanner"); if (pb) pb.style.display = "none";
      document.getElementById("studentDashboard").style.display = "block";
      showPortalTab("tabProfile");
      errorEl.textContent = "";
    } else {
      errorEl.textContent = "Invalid Admission Number or 8-Character Result PIN.";
    }
  } catch (err) {
    errorEl.textContent = "Login Error: " + err.message;
  }
}

function logoutStudent() {
  document.getElementById("studentDashboard").style.display = "none";
  document.getElementById("loginCard").style.display = "block"; const pb = document.getElementById("portalBanner"); if (pb) pb.style.display = "block";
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

function copySchoolAccount() {
  const acct = "2087885554";
  if (navigator.clipboard) {
    navigator.clipboard.writeText(acct);
  }
  const st = document.getElementById("copyAcctStatus");
  if (st) st.textContent = "Account number 2087885554 (UBA) copied! Paste in your bank app.";
}

function submitBankTransferProof(e) {
  e.preventDefault();
  if (!currentLoggedStudent) return;
  const planLabel = document.getElementById("payPlan").options[document.getElementById("payPlan").selectedIndex].text;
  const amt = Number(document.getElementById("payAmount").value).toLocaleString();
  const sender = document.getElementById("depositorName").value.trim();
  const ref = document.getElementById("bankRef").value.trim() || "Not provided";
  const msg =
    "SALVAGE ACADEMY JOOTAR - SCHOOL FEES TRANSFER PROOF\n" +
    "----------------------------------------\n" +
    `Student Name: ${currentLoggedStudent.name}\n` +
    `Admission No: ${currentLoggedStudent.regNo}\n` +
    `Class / Term: ${currentLoggedStudent.class} (${currentLoggedStudent.term})\n` +
    `Payment For: ${planLabel}\n` +
    `Amount Paid: NGN ${amt}\n` +
    `Paid Into: UBA - 2087885554 (ORSONGO PAUL AONDOLUMUN)\n` +
    `Depositor Name: ${sender}\n` +
    `Reference / Time: ${ref}\n\n` +
    "Please confirm payment and update Exam Clearance in OrsongoSRS.";
  window.open("https://wa.me" + encodeURIComponent(msg), "_blank");
}

const GOOGLE_SHEET_URL = "https:" + "//://google.com";

async function postToSchoolSheet(payload) {
  await fetch(GOOGLE_SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
}

async function submitSubjectRegWhatsApp() {
  if (!currentLoggedStudent) return;
  const checked = [...document.querySelectorAll(".subj-chk:checked")];
  if (!checked.length) { alert("Please select at least one subject."); return; }
  const subjList = checked.map((c, i) => `${i + 1}. [${c.dataset.code}] ${c.dataset.title}`).join("; ");
  await postToSchoolSheet({
    formType: "Subject Registration",
    regNo: currentLoggedStudent.regNo,
    studentName: currentLoggedStudent.name,
    studentClass: `${currentLoggedStudent.class} (${currentLoggedStudent.term})`,
    details: `Total: ${checked.length} Subjects -> ${subjList}`,
    contact: "Student Portal"
  });
  alert("Success! Subject registration submitted to Academic Office database and email.");
}

async function submitBankTransferProof(e) {
  e.preventDefault();
  if (!currentLoggedStudent) return;
  const planLabel = document.getElementById("payPlan").options[document.getElementById("payPlan").selectedIndex].text;
  const amt = Number(document.getElementById("payAmount").value).toLocaleString();
  const sender = document.getElementById("depositorName").value.trim();
  const ref = document.getElementById("bankRef").value.trim() || "Not provided";
  await postToSchoolSheet({
    formType: "School Fees Transfer Proof",
    regNo: currentLoggedStudent.regNo,
    studentName: currentLoggedStudent.name,
    studentClass: `${currentLoggedStudent.class} (${currentLoggedStudent.term})`,
    details: `${planLabel} | Paid: NGN ${amt} into UBA 2087885554 | Sender: ${sender} | Ref: ${ref}`,
    contact: sender
  });
  alert("Payment Proof Submitted! Sent directly to Bursary Spreadsheet and Email.");
  e.target.reset();
}

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) {
    nav.classList.toggle("active");
    nav.classList.toggle("show");
  }
}
