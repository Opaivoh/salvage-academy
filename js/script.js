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
      document.getElementById("stuInfo").innerHTML =
        `<strong>Name:</strong> ${student.name} | <strong>Reg No:</strong> ${student.regNo} | <strong>Class:</strong> ${student.class} | <strong>Term:</strong> ${student.term}`;
      document.getElementById("stuRemark").textContent = student.remark;

      const tbody = document.getElementById("resultBody");
      tbody.innerHTML = student.scores.map(sc =>
        `<tr><td>${sc.subject}</td><td>${sc.ca1}</td><td>${sc.ca2}</td><td>${sc.exam}</td><td><strong>${sc.total}</strong></td><td><strong>${sc.grade}</strong></td></tr>`
      ).join("");

      document.getElementById("loginCard").style.display = "none";
      document.getElementById("studentDashboard").style.display = "block";
      errorEl.textContent = "";
    } else {
      errorEl.textContent = "Invalid Admission Number or 8-Character Result PIN. Demo: SAJ/2026/001 | PIN: A8K9P2X4";
    }
  } catch (err) {
    errorEl.textContent = "Unable to load results database. If testing locally, open with VS Code Live Server or Python HTTP server.";
  }
}

function logoutStudent() {
  document.getElementById("studentDashboard").style.display = "none";
  document.getElementById("loginCard").style.display = "block";
  document.getElementById("regNo").value = "";
  document.getElementById("pin").value = "";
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
