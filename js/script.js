function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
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

  document.querySelectorAll(".sidebar-links").forEach(ul => {
    ul.style.display = "none";
  });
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
  const regNo = document.getElementById("regNo").value.trim().toUpperCase();
  const pin = document.getElementById("pin").value.trim().toUpperCase();
  const errorEl = document.getElementById("loginError");

  try {
    const response = await fetch("data/results.json");
    const students = await response.json();
    const student = students.find(s => s.regNo.toUpperCase() === regNo && s.pin.toUpperCase() === pin);

    if (student) {
      const now = new Date().toLocaleString("en-NG", { dateStyle: "full", timeStyle: "short" });
      document.getElementById("statusStudent").textContent = `${student.name.toUpperCase()} (${student.regNo})`;
      document.getElementById("statusLogin").textContent = `Last Login: ${now}`;
      document.getElementById("statusTerm").textContent = `Term: ${student.term}`;

      document.getElementById("profReg").textContent = student.regNo;
      document.getElementById("profName").textContent = student.name.toUpperCase();
      document.getElementById("profClass").textContent = student.class;
      document.getElementById("profTerm").textContent = student.term;
      document.getElementById("stuRemark").textContent = student.remark;

      const fees = student.fees || { expected: 0, paid: 0, balance: 0, cleared: false, receipts: [] };
      const statusText = fees.cleared ? "CLEARED FOR EXAMS" : `NOT CLEARED (Balance: N${fees.balance.toLocaleString()})`;
      const profStatusEl = document.getElementById("profStatus");
      profStatusEl.textContent = statusText;
      profStatusEl.style.color = fees.cleared ? "#006600" : "#c0392b";
      profStatusEl.style.fontWeight = "bold";

      // Populate Exam Clearance Card
      document.getElementById("cardName").textContent = student.name.toUpperCase();
      document.getElementById("cardReg").textContent = student.regNo;
      document.getElementById("cardClass").textContent = student.class;
      document.getElementById("cardTerm").textContent = student.term;
      document.getElementById("cardExpected").textContent = "N" + fees.expected.toLocaleString();
      document.getElementById("cardPaid").textContent = "N" + fees.paid.toLocaleString();
      document.getElementById("cardBalance").textContent = "N" + fees.balance.toLocaleString();
      document.getElementById("cardReceipts").textContent = fees.receipts.length ? fees.receipts.join(", ") : "No payment recorded yet";

      const badge = document.getElementById("clearanceBadge");
      const printBtn = document.getElementById("printExamBtn");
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

      const tbody = document.getElementById("resultBody");
      tbody.innerHTML = student.scores.map(sc =>
        `<tr><td>${sc.subject}</td><td>${sc.ca1}</td><td>${sc.ca2}</td><td>${sc.exam}</td><td><strong>${sc.total}</strong></td><td><strong>${sc.grade}</strong></td></tr>`
      ).join("");

      document.getElementById("loginCard").style.display = "none";
      document.getElementById("studentDashboard").style.display = "block";
      showPortalTab("tabProfile");
      errorEl.textContent = "";
    } else {
      errorEl.textContent = "Invalid Admission Number or 8-Character Result PIN.";
    }
  } catch (err) {
    errorEl.textContent = "Unable to load results database. Open via http://localhost:8000/portal.html";
  }
}

function logoutStudent() {
  document.getElementById("studentDashboard").style.display = "none";
  document.getElementById("loginCard").style.display = "block";
  document.getElementById("regNo").value = "";
  document.getElementById("pin").value = "";
}
