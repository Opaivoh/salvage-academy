function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}

function submitAdmissionForm(event) {
  event.preventDefault();
  const parentName = document.getElementById("parentName").value;
  const phone = document.getElementById("parentPhone").value;
  const studentName = document.getElementById("studentName").value;
  const studentClass = document.getElementById("studentClass").value;
  const message = document.getElementById("message").value;

  const feedback = document.getElementById("formFeedback");
  feedback.textContent = "Inquiry prepared for " + studentName + " (" + studentClass + "). Redirecting to WhatsApp...";

  const text = `Hello SALVAGE ACADEMY JOOTAR,%0A*Admission Inquiry*%0AParent: ${parentName}%0APhone: ${phone}%0AStudent: ${studentName}%0AClass Applying For: ${studentClass}%0ANote: ${message}`;
  window.open(`https://wa.me{text}`, "_blank");
}

function loginStudent(event) {
  event.preventDefault();
  const regNo = document.getElementById("regNo").value.trim().toUpperCase();
  const pin = document.getElementById("pin").value.trim();
  const errorEl = document.getElementById("loginError");

  // Demo student credentials for offline testing
  if (regNo === "SAJ/2026/001" && pin === "1234") {
    document.getElementById("loginCard").style.display = "none";
    document.getElementById("studentDashboard").style.display = "block";
    errorEl.textContent = "";
  } else {
    errorEl.textContent = "Invalid Admission Number or Scratch Card PIN. Try Demo: SAJ/2026/001 and PIN: 1234";
  }
}

function logoutStudent() {
  document.getElementById("studentDashboard").style.display = "none";
  document.getElementById("loginCard").style.display = "block";
  document.getElementById("regNo").value = "";
  document.getElementById("pin").value = "";
}
