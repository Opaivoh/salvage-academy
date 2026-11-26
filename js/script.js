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

function showPortalTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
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
