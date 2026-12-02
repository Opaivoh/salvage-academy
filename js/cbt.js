const CBT_BANKS = {
  PRIMARY_GEN: [
    { q: "Place value of 7 in 4,782?", opts: ["Units", "Tens", "Hundreds", "Thousands"], ans: 2 },
    { q: "Simplify: 3/4 + 1/4", opts: ["4/8", "1", "2/4", "3/16"], ans: 1 },
    { q: "Organ that pumps blood in the body?", opts: ["Lungs", "Brain", "Heart", "Kidney"], ans: 2 },
    { q: "Plural of 'child' is _____.", opts: ["childs", "childrens", "children", "childes"], ans: 2 },
    { q: "Perimeter of a square of side 6 cm?", opts: ["12 cm", "36 cm", "24 cm", "18 cm"], ans: 2 }
  ],
  JSS_GEN: [
    { q: "Solve: 3x - 5 = 16", opts: ["x = 5", "x = 7", "x = 21", "x = 11"], ans: 1 },
    { q: "Nearest in meaning to DILIGENT:", opts: ["Lazy", "Hardworking", "Careless", "Proud"], ans: 1 },
    { q: "Simple interest on N4,000 for 2 yrs at 5%?", opts: ["N200", "N400", "N800", "N100"], ans: 1 },
    { q: "Basic unit of life is the _____.", opts: ["Tissue", "Organ", "Cell", "System"], ans: 2 },
    { q: "Chemical symbol for Iron?", opts: ["Ir", "Fe", "In", "Io"], ans: 1 }
  ],
  SSS_GEN: [
    { q: "If 2^(x+1) = 32, find x.", opts: ["3", "4", "5", "6"], ans: 1 },
    { q: "Neither the principal nor the teachers _____ aware.", opts: ["is", "was", "were", "has been"], ans: 2 },
    { q: "Powerhouse of the cell?", opts: ["Ribosome", "Nucleus", "Mitochondrion", "Chloroplast"], ans: 2 },
    { q: "Gradient of line joining (2,3) and (4,9)?", opts: ["2", "3", "6", "1/3"], ans: 1 },
    { q: "Factorize: x^2 - 9", opts: ["(x-3)(x-3)", "(x+3)(x-3)", "(x+9)(x-1)", "x(x-9)"], ans: 1 }
  ]
};
let cbtQuestions=[], cbtAnswers=[], cbtIdx=0, cbtSeconds=600, cbtTimerInt=null, cbtMeta={};
function startCBTExam(e) {
  e.preventDefault();
  const sel = document.getElementById("cbtBankSelect");
  cbtMeta = { name: document.getElementById("cbtCandidateName").value.trim().toUpperCase(), reg: document.getElementById("cbtCandidateReg").value.trim() || "PRACTICE", title: sel.options[sel.selectedIndex].text };
  cbtQuestions = CBT_BANKS[sel.value]; cbtAnswers = new Array(cbtQuestions.length).fill(null); cbtIdx = 0; cbtSeconds = 600;
  document.getElementById("cbtSetupCard").style.display = "none"; document.getElementById("cbtExamCard").style.display = "block";
  document.getElementById("cbtHeaderTitle").textContent = cbtMeta.title; document.getElementById("cbtHeaderUser").textContent = `${cbtMeta.name} (${cbtMeta.reg})`;
  renderCBTQuestion();
  cbtTimerInt = setInterval(() => { cbtSeconds--; document.getElementById("cbtClock").textContent = `${String(Math.floor(cbtSeconds/60)).padStart(2,"0")}:${String(cbtSeconds%60).padStart(2,"0")}`; if (cbtSeconds <= 0) finishCBTExam(); }, 1000);
}
function renderCBTQuestion() {
  const qObj = cbtQuestions[cbtIdx];
  document.getElementById("cbtQuestionArea").innerHTML = `<p style="font-weight:bold;">Q${cbtIdx+1}/${cbtQuestions.length}: ${qObj.q}</p>` + qObj.opts.map((o, i) => `<label class="cbt-opt"><input type="radio" name="cbtOpt" ${cbtAnswers[cbtIdx]===i?"checked":""} onchange="cbtAnswers[${cbtIdx}]=${i};renderCBTPills();"> ${String.fromCharCode(65+i)}. ${o}</label>`).join("");
  renderCBTPills();
}
function navCBT(s) { const n = cbtIdx + s; if (n >= 0 && n < cbtQuestions.length) { cbtIdx = n; renderCBTQuestion(); } }
function renderCBTPills() { document.getElementById("cbtPills").innerHTML = cbtQuestions.map((_, i) => `<button type="button" class="q-pill ${cbtAnswers[i]!==null?'answered':''}" onclick="cbtIdx=${i};renderCBTQuestion();">${i+1}</button>`).join(""); }
async function finishCBTExam() {
  clearInterval(cbtTimerInt); let score = 0;
  const rev = cbtQuestions.map((q, i) => { const ok = cbtAnswers[i]===q.ans; if (ok) score++; return `<div style="padding:0.4rem 0;border-bottom:1px solid #eee;"><strong>Q${i+1}:</strong> ${q.q}<br><span style="color:${ok?'#006600':'#c0392b'};">Yours: ${cbtAnswers[i]!==null?q.opts[cbtAnswers[i]]:'None'} | Correct: <strong>${q.opts[q.ans]}</strong></span></div>`; }).join("");
  const pct = Math.round((score/cbtQuestions.length)*100);
  document.getElementById("cbtExamCard").style.display = "none"; document.getElementById("cbtResultCard").style.display = "block";
  document.getElementById("cbtScoreSummary").innerHTML = `<strong>Candidate:</strong> ${cbtMeta.name}<br><strong>Score:</strong> ${score}/${cbtQuestions.length} (${pct}%)`;
  document.getElementById("cbtCorrectionList").innerHTML = rev;
  if (typeof postToSchoolSheet === "function") await postToSchoolSheet({ formType: "CBT Score", regNo: cbtMeta.reg, studentName: cbtMeta.name, studentClass: cbtMeta.title, details: `${score}/${cbtQuestions.length} (${pct}%)`, contact: "CBT" });
}
