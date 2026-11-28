const STAFF_ACCOUNTS = {
  "ADMIN": { pass: "SAJ2026", role: "Principal / Administrator" },
  "EXAM": { pass: "SAJ2026", role: "Examination Officer" },
  "BURSAR": { pass: "SAJ2026", role: "School Bursary" },
  "STAFF01": { pass: "SAJ2026", role: "Subject Teacher" }
};
function loginStaff(e) {
  e.preventDefault();
  const id = document.getElementById("staffId").value.replace(/\s+/g, "").toUpperCase();
  const pass = document.getElementById("staffPass").value.trim();
  const err = document.getElementById("staffError");
  if (!STAFF_ACCOUNTS[id] || STAFF_ACCOUNTS[id].pass !== pass) { err.textContent = "Invalid Staff ID or Passkey."; err.style.display = "block"; return; }
  err.style.display = "none";
  sessionStorage.setItem("saj_staff_user", `${id} (${STAFF_ACCOUNTS[id].role})`);
  showStaffWorkspace();
}
function showStaffWorkspace() {
  const user = sessionStorage.getItem("saj_staff_user");
  if (!user) return;
  document.getElementById("staffLoginCard").style.display = "none";
  document.getElementById("staffWorkspace").style.display = "block";
  document.getElementById("loggedStaffLabel").textContent = user;
  const students = window.RESULTS_DATA || [];
  const classes = [...new Set(students.map(s => s.class))].sort();
  document.getElementById("entryClassSelect").innerHTML = classes.map(c => `<option value="${c}">${c}</option>`).join("");
  document.getElementById("rosterClassFilter").innerHTML = `<option value="ALL">All Classes (${students.length})</option>` + classes.map(c => `<option value="${c}">${c}</option>`).join("");
  loadScoreEntryRows(); renderStaffRoster();
}
function logoutStaff() { sessionStorage.removeItem("saj_staff_user"); location.reload(); }
function openStaffTab(id, btn) {
  document.querySelectorAll(".staff-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".staff-tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(id).classList.add("active"); btn.classList.add("active");
}
function calcGrade(t) { return t>=75?"A1":t>=70?"B2":t>=65?"B3":t>=60?"C4":t>=55?"C5":t>=50?"C6":t>=45?"D7":t>=40?"E8":"F9"; }
function loadScoreEntryRows() {
  const cls = document.getElementById("entryClassSelect").value;
  const rows = (window.RESULTS_DATA || []).filter(s => s.class === cls);
  document.getElementById("scoreEntryBody").innerHTML = rows.map((s, i) => `<tr data-reg="${s.regNo}" data-name="${s.name}"><td>${i+1}</td><td>${s.regNo}</td><td>${s.name}</td><td><input type="number" min="0" max="20" class="score-input ca1" oninput="recalcRow(this)"></td><td><input type="number" min="0" max="20" class="score-input ca2" oninput="recalcRow(this)"></td><td><input type="number" min="0" max="60" class="score-input exam" oninput="recalcRow(this)"></td><td class="row-total" style="font-weight:bold;">0</td><td class="row-grade" style="font-weight:bold;">-</td></tr>`).join("");
}
function recalcRow(inp) {
  const tr = inp.closest("tr");
  const tot = (Number(tr.querySelector(".ca1").value)||0) + (Number(tr.querySelector(".ca2").value)||0) + (Number(tr.querySelector(".exam").value)||0);
  tr.querySelector(".row-total").textContent = tot; tr.querySelector(".row-grade").textContent = calcGrade(tot);
}
function exportScoresCSV() {
  const cls = document.getElementById("entryClassSelect").value, subj = document.getElementById("entrySubject").value.trim() || "Subject";
  const rows = [["AdmissionNo","StudentName","Class","Subject","CA1","CA2","Exam","Total","Grade"]];
  document.querySelectorAll("#scoreEntryBody tr").forEach(tr => rows.push([tr.dataset.reg, `"${tr.dataset.name}"`, cls, `"${subj}"`, tr.querySelector(".ca1").value||0, tr.querySelector(".ca2").value||0, tr.querySelector(".exam").value||0, tr.querySelector(".row-total").textContent, tr.querySelector(".row-grade").textContent]));
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([rows.map(r=>r.join(",")).join("\n")], {type:"text/csv"})); a.download = `${cls}_${subj}_Scores.csv`.replace(/\s+/g,"_"); a.click();
}
function sendScoresWhatsApp() {
  const cls = document.getElementById("entryClassSelect").value, subj = document.getElementById("entrySubject").value.trim() || "Subject";
  let lines = [`SALVAGE ACADEMY JOOTAR - SCORES`, `Class: ${cls} | Subject: ${subj}`, `By: ${sessionStorage.getItem("saj_staff_user")}`];
  document.querySelectorAll("#scoreEntryBody tr").forEach(tr => { const t = tr.querySelector(".row-total").textContent; if (Number(t)>0) lines.push(`${tr.dataset.reg}: CA1=${tr.querySelector(".ca1").value||0}, CA2=${tr.querySelector(".ca2").value||0}, Exam=${tr.querySelector(".exam").value||0} => ${t} (${tr.querySelector(".row-grade").textContent})`); });
  window.open("https://wa.me" + encodeURIComponent(lines.join("\n")), "_blank");
}
function renderStaffRoster() {
  const f = document.getElementById("rosterClassFilter").value;
  const rows = (window.RESULTS_DATA || []).filter(s => f === "ALL" || s.class === f);
  document.getElementById("staffRosterBody").innerHTML = rows.map((s, i) => { const bal = (s.fees && Number(s.fees.balance))||0; return `<tr><td>${i+1}</td><td>${s.regNo}</td><td>${s.name}</td><td>${s.class}</td><td>${s.average||"-"}</td><td>₦${bal.toLocaleString()}</td><td style="font-weight:bold;color:${bal<=0?'#006600':'#c0392b'};">${bal<=0?'CLEARED':'OWING'}</td></tr>`; }).join("");
}
window.addEventListener("DOMContentLoaded", showStaffWorkspace);
