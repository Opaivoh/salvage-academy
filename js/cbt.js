const CBT_BANKS = {
  PRI_MTH: [
    { q: "Place value of 7 in 4,782?", opts: ["Units", "Tens", "Hundreds", "Thousands"], ans: 2 },
    { q: "Simplify: 3/4 + 1/4", opts: ["4/8", "1", "2/4", "3/16"], ans: 1 },
    { q: "Perimeter of a square of side 6 cm?", opts: ["12 cm", "36 cm", "24 cm", "18 cm"], ans: 2 },
    { q: "Express 0.75 as a fraction in lowest term.", opts: ["75/10", "3/4", "7/5", "1/4"], ans: 1 },
    { q: "If 5 books cost ₦1,500, how much will 3 books cost?", opts: ["₦600", "₦900", "₦1,000", "₦450"], ans: 1 }
  ],
  PRI_ENG: [
    { q: "Choose the correct spelling:", opts: ["Enviroment", "Environment", "Envirunment", "Invironment"], ans: 1 },
    { q: "The plural of 'child' is _____.", opts: ["childs", "childrens", "children", "childes"], ans: 2 },
    { q: "She _____ to school every morning.", opts: ["walk", "walks", "walking", "walked"], ans: 1 },
    { q: "Opposite in meaning to 'ANCIENT':", opts: ["Old", "Modern", "Broken", "Heavy"], ans: 1 },
    { q: "Identify the noun in: 'Jootar is a peaceful town.'", opts: ["peaceful", "is", "Jootar", "a"], ans: 2 }
  ],
  PRI_BST: [
    { q: "Which organ pumps blood around the body?", opts: ["Lungs", "Brain", "Heart", "Kidney"], ans: 2 },
    { q: "Plants make their food through _____.", opts: ["Respiration", "Photosynthesis", "Digestion", "Germination"], ans: 1 },
    { q: "Water boils at what temperature?", opts: ["0°C", "50°C", "100°C", "212°C"], ans: 2 },
    { q: "Which sense organ is used for hearing?", opts: ["Nose", "Ear", "Skin", "Tongue"], ans: 1 },
    { q: "A magnet attracts objects made of _____.", opts: ["Wood", "Plastic", "Iron", "Rubber"], ans: 2 }
  ],
  PRI_NVE: [
    { q: "How many states are there in Nigeria?", opts: ["30", "36", "37", "28"], ans: 1 },
    { q: "The colors of the Nigerian flag are _____.", opts: ["Green and Yellow", "Green, White, Green", "Blue and White", "Green and Red"], ans: 1 },
    { q: "Who is the head of a nuclear family?", opts: ["Uncle", "Father", "Neighbor", "Prefect"], ans: 1 },
    { q: "The capital city of Benue State is _____.", opts: ["Gboko", "Otukpo", "Makurdi", "Katsina-Ala"], ans: 2 },
    { q: "Respecting elders and obeying school rules shows good _____.", opts: ["Pride", "Discipline", "Anger", "Laziness"], ans: 1 }
  ],
  PRI_QVR: [
    { q: "Complete the series: 2, 4, 8, 16, ___", opts: ["20", "24", "32", "18"], ans: 2 },
    { q: "DOCTOR is to HOSPITAL as TEACHER is to _____.", opts: ["Market", "School", "Farm", "Bank"], ans: 1 },
    { q: "If CAT = 3-1-20, then BAT = _____.", opts: ["2-1-20", "1-2-20", "2-20-1", "3-2-20"], ans: 0 },
    { q: "Find the odd one out:", opts: ["Mango", "Orange", "Banana", "Chair"], ans: 3 },
    { q: "What number comes half-way between 10 and 20?", opts: ["12", "15", "18", "14"], ans: 1 }
  ],
  PRI_ICT: [
    { q: "CPU stands for _____.", opts: ["Central Processing Unit", "Computer Power Unit", "Central Print Unit", "Control Program Unit"], ans: 0 },
    { q: "Which device looks like a television screen?", opts: ["Keyboard", "Mouse", "Monitor", "Printer"], ans: 2 },
    { q: "The mouse is used for _____.", opts: ["Typing letters", "Clicking and pointing", "Printing paper", "Playing music"], ans: 1 },
    { q: "Which key is used to create space between words?", opts: ["Enter key", "Shift key", "Spacebar", "Backspace"], ans: 2 },
    { q: "A computer is an electronic _____.", opts: ["Animal", "Machine", "Plant", "Toy"], ans: 1 }
  ],
  JSS_MTH: [
    { q: "Solve for x: 3x - 5 = 16", opts: ["5", "7", "21", "11"], ans: 1 },
    { q: "Simple interest on ₦4,000 for 2 years at 5% p.a.?", opts: ["₦200", "₦400", "₦800", "₦100"], ans: 1 },
    { q: "Area of a triangle with base 10 cm and height 6 cm?", opts: ["60 cm²", "16 cm²", "30 cm²", "15 cm²"], ans: 2 },
    { q: "Convert 1101 base 2 to base 10.", opts: ["11", "13", "15", "9"], ans: 1 },
    { q: "Sum of angles in a triangle is _____.", opts: ["90°", "360°", "180°", "270°"], ans: 2 }
  ],
  JSS_ENG: [
    { q: "Nearest in meaning to 'DILIGENT':", opts: ["Lazy", "Hardworking", "Careless", "Proud"], ans: 1 },
    { q: "Adjective in: 'The brilliant student won a prize.'", opts: ["student", "won", "brilliant", "prize"], ans: 2 },
    { q: "Neither Tunde nor his friends _____ present.", opts: ["was", "were", "is", "has"], ans: 1 },
    { q: "Question tag: 'You came early, _____?'", opts: ["didn't you", "don't you", "isn't it", "did you"], ans: 0 },
    { q: "Life story of a person written by another person:", opts: ["Autobiography", "Biography", "Poem", "Drama"], ans: 1 }
  ],
  JSS_BSC: [
    { q: "Basic unit of life in all living organisms:", opts: ["Tissue", "Organ", "Cell", "System"], ans: 2 },
    { q: "Chemical symbol for Iron:", opts: ["Ir", "Fe", "In", "Io"], ans: 1 },
    { q: "Which is a renewable energy source?", opts: ["Coal", "Crude oil", "Solar energy", "Natural gas"], ans: 2 },
    { q: "Instrument used to measure temperature:", opts: ["Barometer", "Thermometer", "Hygrometer", "Ammeter"], ans: 1 },
    { q: "Gas needed by humans for respiration:", opts: ["Nitrogen", "Carbon dioxide", "Oxygen", "Helium"], ans: 2 }
  ],
  JSS_BTC: [
    { q: "First aid is the _____ treatment given to an injured person.", opts: ["Final", "Immediate", "Expensive", "Surgical"], ans: 1 },
    { q: "Which tool is used for driving nails into wood?", opts: ["Saw", "Chisel", "Hammer", "File"], ans: 2 },
    { q: "T-square is used in technical drawing for drawing _____ lines.", opts: ["Vertical", "Horizontal", "Curved", "Dotted"], ans: 1 },
    { q: "Hardwood trees usually have _____ leaves.", opts: ["Needle-like", "Broad", "No", "Thorny"], ans: 1 },
    { q: "Which of these is a ferrous metal?", opts: ["Copper", "Aluminum", "Steel", "Brass"], ans: 2 }
  ],
  JSS_SOS: [
    { q: "The arm of government that makes laws is the _____.", opts: ["Executive", "Judiciary", "Legislature", "Police"], ans: 2 },
    { q: "Man's physical and social surroundings is called _____.", opts: ["Culture", "Environment", "Family", "Marriage"], ans: 1 },
    { q: "Nigeria gained independence on 1st October _____.", opts: ["1957", "1960", "1963", "1999"], ans: 1 },
    { q: "Which agency fights corruption in Nigeria?", opts: ["FRSC", "EFCC", "NAFDAC", "NEMA"], ans: 1 },
    { q: "Traffic light color that means 'STOP' is _____.", opts: ["Green", "Amber", "Red", "Blue"], ans: 2 }
  ],
  JSS_BUS: [
    { q: "A place where clerical and administrative work is done:", opts: ["Workshop", "Office", "Warehouse", "Farm"], ans: 1 },
    { q: "Buying and selling of goods and services is called _____.", opts: ["Production", "Trade", "Insurance", "Banking"], ans: 1 },
    { q: "A document sent by a seller to a buyer showing amount owed:", opts: ["Receipt", "Invoice", "Cheque", "Waybill"], ans: 1 },
    { q: "Aid to trade that covers risks of fire or theft:", opts: ["Transport", "Advertising", "Insurance", "Warehousing"], ans: 2 },
    { q: "The left-hand side of a cash book is the _____ side.", opts: ["Credit", "Debit", "Balance", "Contra"], ans: 1 }
  ],
  JSS_AGR: [
    { q: "Crops grown mainly for sale and export are called _____ crops.", opts: ["Food", "Cash", "Forage", "Cover"], ans: 1 },
    { q: "Which soil type holds the highest amount of water?", opts: ["Sandy soil", "Clay soil", "Loamy soil", "Gravel"], ans: 1 },
    { q: "The best soil for crop production is _____ soil.", opts: ["Clay", "Sandy", "Loamy", "Rocky"], ans: 2 },
    { q: "Yam and cassava are propagated using _____.", opts: ["Seeds", "Stem cuttings / setts", "Leaves", "Flowers"], ans: 1 },
    { q: "Animals kept on the farm for meat, milk, and eggs are _____.", opts: ["Pests", "Livestock", "Predators", "Weeds"], ans: 1 }
  ],
  JSS_CRS: [
    { q: "In how many days did God create the heavens and the earth?", opts: ["5 days", "6 days", "7 days", "10 days"], ans: 1 },
    { q: "Who led the Israelites out of slavery in Egypt?", opts: ["Joshua", "Abraham", "Moses", "David"], ans: 2 },
    { q: "Jesus was born in the town of _____.", opts: ["Nazareth", "Jerusalem", "Bethlehem", "Jericho"], ans: 2 },
    { q: "Who betrayed Jesus for thirty pieces of silver?", opts: ["Peter", "Judas Iscariot", "Thomas", "John"], ans: 1 },
    { q: "The first book of the Bible is _____.", opts: ["Exodus", "Matthew", "Genesis", "Psalms"], ans: 2 }
  ],
  JSS_ICT: [
    { q: "RAM stands for _____.", opts: ["Read Access Memory", "Random Access Memory", "Run All Memory", "Rapid Action Module"], ans: 1 },
    { q: "Which of these is an output device?", opts: ["Scanner", "Microphone", "Printer", "Joystick"], ans: 2 },
    { q: "Software that controls overall computer hardware:", opts: ["MS Word", "Operating System", "CorelDraw", "Browser"], ans: 1 },
    { q: "1 Byte is equal to _____ bits.", opts: ["4", "8", "16", "32"], ans: 1 },
    { q: "WWW stands for _____.", opts: ["World Wide Web", "Wide World Web", "Web World Wide", "World Web Work"], ans: 0 }
  ],
  SSS_MTH: [
    { q: "If 2^(x+1) = 32, find x.", opts: ["3", "4", "5", "6"], ans: 1 },
    { q: "Gradient of line joining (2, 3) and (4, 9):", opts: ["2", "3", "6", "1/3"], ans: 1 },
    { q: "Factorize: x² - 9", opts: ["(x-3)(x-3)", "(x+3)(x-3)", "(x+9)(x-1)", "x(x-9)"], ans: 1 },
    { q: "If sin θ = 3/5 (acute), find cos θ.", opts: ["4/5", "3/4", "5/4", "2/5"], ans: 0 },
    { q: "Evaluate log₁₀(1000).", opts: ["2", "3", "10", "100"], ans: 1 }
  ],
  SSS_ENG: [
    { q: "Neither the principal nor the teachers _____ aware.", opts: ["is", "was", "were", "has been"], ans: 2 },
    { q: "Figure of speech in 'The wind whispered through the trees':", opts: ["Simile", "Hyperbole", "Personification", "Irony"], ans: 2 },
    { q: "Opposite in meaning to 'FRUGAL':", opts: ["Thrifty", "Extravagant", "Careful", "Honest"], ans: 1 },
    { q: "By next year, we _____ our final exams.", opts: ["will finish", "will have finished", "finished", "finish"], ans: 1 },
    { q: "Correctly punctuated sentence:", opts: ["Its a fine day.", "It's a fine day.", "Its' a fine day.", "It is' a day."], ans: 1 }
  ],
  SSS_BIO: [
    { q: "Powerhouse of the cell:", opts: ["Ribosome", "Nucleus", "Mitochondrion", "Chloroplast"], ans: 2 },
    { q: "Blood vessel carrying oxygenated blood from lungs to heart:", opts: ["Pulmonary artery", "Pulmonary vein", "Aorta", "Vena cava"], ans: 1 },
    { q: "Movement of water across a semi-permeable membrane:", opts: ["Diffusion", "Osmosis", "Active transport", "Translocation"], ans: 1 },
    { q: "Vitamin deficiency that causes scurvy:", opts: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], ans: 2 },
    { q: "Association where both organisms benefit:", opts: ["Parasitism", "Mutualism", "Commensalism", "Predation"], ans: 1 }
  ],
  SSS_CHM: [
    { q: "Gas that turns lime water milky:", opts: ["Oxygen", "Hydrogen", "Carbon (IV) oxide", "Nitrogen"], ans: 2 },
    { q: "pH of a neutral solution at 25°C:", opts: ["0", "7", "14", "1"], ans: 1 },
    { q: "Atomic number is the number of _____ in an atom.", opts: ["Neutrons", "Protons", "Nucleons", "Isotopes"], ans: 1 },
    { q: "Process of coating iron with zinc to prevent rusting:", opts: ["Electrolysis", "Galvanizing", "Smelting", "Alloying"], ans: 1 },
    { q: "General formula of alkanes:", opts: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"], ans: 1 }
  ],
  SSS_PHY: [
    { q: "SI unit of electrical resistance is _____.", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 2 },
    { q: "Rate of change of velocity with time is _____.", opts: ["Speed", "Displacement", "Acceleration", "Momentum"], ans: 2 },
    { q: "Heat transfer in a vacuum occurs by _____.", opts: ["Conduction", "Convection", "Radiation", "Evaporation"], ans: 2 },
    { q: "Instrument used to measure electric current:", opts: ["Voltmeter", "Ammeter", "Galvanometer", "Ohmmeter"], ans: 1 },
    { q: "Formula for kinetic energy:", opts: ["mgh", "1/2 mv²", "mv", "ma"], ans: 1 }
  ],
  SSS_ECO: [
    { q: "Basic economic problem of all societies is _____.", opts: ["Inflation", "Scarcity", "Unemployment", "Taxation"], ans: 1 },
    { q: "Next best alternative forgone when a choice is made:", opts: ["Scale of preference", "Opportunity cost", "Marginal cost", "Utility"], ans: 1 },
    { q: "Reward for land as a factor of production:", opts: ["Wages", "Interest", "Rent", "Profit"], ans: 2 },
    { q: "A market with a single seller is called _____.", opts: ["Oligopoly", "Monopoly", "Duopoly", "Perfect market"], ans: 1 },
    { q: "Central bank of Nigeria is abbreviated as _____.", opts: ["UBA", "CBN", "NDIC", "SEC"], ans: 1 }
  ],
  SSS_GOV: [
    { q: "Rule of law means supremacy of the _____ over everyone.", opts: ["Military", "Constitution", "President", "Police"], ans: 1 },
    { q: "Arm of government that interprets laws:", opts: ["Executive", "Legislature", "Judiciary", "Civil Service"], ans: 2 },
    { q: "Nigeria became a republic in _____.", opts: ["1960", "1963", "1966", "1979"], ans: 1 },
    { q: "System of government where power is shared between central and state governments:", opts: ["Unitary", "Federalism", "Confederal", "Monarchy"], ans: 1 },
    { q: "Minimum voting age in Nigeria:", opts: ["16", "18", "21", "25"], ans: 1 }
  ],
  SSS_ACC: [
    { q: "Accounting equation is Assets = Capital + _____.", opts: ["Drawings", "Liabilities", "Expenses", "Revenue"], ans: 1 },
    { q: "Every debit entry must have a corresponding _____ entry.", opts: ["Contra", "Credit", "Journal", "Suspense"], ans: 1 },
    { q: "Goods bought for resale are recorded in the _____ account.", opts: ["Sales", "Purchases", "Capital", "Drawings"], ans: 1 },
    { q: "A cheque dated for a future date is called a _____ cheque.", opts: ["Stale", "Post-dated", "Crossed", "Dishonored"], ans: 1 },
    { q: "Excess of current assets over current liabilities is _____.", opts: ["Fixed capital", "Working capital", "Authorized capital", "Net profit"], ans: 1 }
  ],
  SSS_LIT: [
    { q: "The three main genres of literature are Prose, Drama, and _____.", opts: ["Fiction", "Poetry", "Comedy", "Satire"], ans: 1 },
    { q: "A 14-line poem with a fixed rhyme scheme is a _____.", opts: ["Ballad", "Sonnet", "Elegy", "Ode"], ans: 1 },
    { q: "The central character in a literary work is the _____.", opts: ["Antagonist", "Protagonist", "Narrator", "Clown"], ans: 1 },
    { q: "Comparison using 'like' or 'as' is called _____.", opts: ["Metaphor", "Simile", "Irony", "Alliteration"], ans: 1 },
    { q: "A play that ends in sorrow or death of the hero is a _____.", opts: ["Comedy", "Tragedy", "Farce", "Melodrama"], ans: 1 }
  ],
  SSS_AGR: [
    { q: "Practice of growing different crops in sequence on the same land:", opts: ["Monocropping", "Crop rotation", "Bush fallowing", "Mixed farming"], ans: 1 },
    { q: "Plant nutrient responsible for green leaf development:", opts: ["Phosphorus", "Nitrogen", "Potassium", "Calcium"], ans: 1 },
    { q: "Ruminant farm animals have _____ stomach compartments.", opts: ["Two", "Three", "Four", "Five"], ans: 2 },
    { q: "Causal organism of cassava mosaic disease is a _____.", opts: ["Fungus", "Bacterium", "Virus", "Nematode"], ans: 2 },
    { q: "Removal of excess seedlings from a stand is called _____.", opts: ["Pruning", "Thinning", "Mulching", "Weeding"], ans: 1 }
  ],
  SSS_ICT: [
    { q: "Database key that uniquely identifies each record in a table:", opts: ["Foreign key", "Primary key", "Composite key", "Index key"], ans: 1 },
    { q: "In MS Excel, every formula begins with _____.", opts: ["+", "=", "#", "@"], ans: 1 },
    { q: "LAN stands for _____.", opts: ["Large Area Network", "Local Area Network", "Long Access Node", "Line Area Net"], ans: 1 },
    { q: "Shortcut to copy selected text on Windows:", opts: ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z"], ans: 1 },
    { q: "Malicious software designed to harm a computer is called _____.", opts: ["Firmware", "Malware", "Freeware", "Shareware"], ans: 1 }
  ]
};
let cbtQuestions=[], cbtAnswers=[], cbtIdx=0, cbtSeconds=600, cbtTimerInt=null, cbtMeta={};
function startCBTExam(e) {
  e.preventDefault();
  const sel = document.getElementById("cbtBankSelect");
  cbtMeta = { name: document.getElementById("cbtCandidateName").value.trim().toUpperCase(), reg: document.getElementById("cbtCandidateReg").value.trim() || "PRACTICE", title: sel.options[sel.selectedIndex].text };
  cbtQuestions = (window.JAMB_BANKS && window.JAMB_BANKS[sel.value]) || CBT_BANKS[sel.value]; cbtAnswers = new Array(cbtQuestions.length).fill(null); cbtIdx = 0; cbtSeconds = 1800;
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
  document.getElementById("cbtScoreSummary").innerHTML = `<strong>Candidate:</strong> ${cbtMeta.name}<br><strong>Exam:</strong> ${cbtMeta.title}<br><strong>Score:</strong> ${score}/${cbtQuestions.length} (${pct}%)`;
  document.getElementById("cbtCorrectionList").innerHTML = rev;
  if (typeof postToSchoolSheet === "function") await postToSchoolSheet({ formType: "CBT Score", regNo: cbtMeta.reg, studentName: cbtMeta.name, studentClass: cbtMeta.title, details: `${score}/${cbtQuestions.length} (${pct}%)`, contact: "CBT" });
}

CBT_BANKS.ENT_PRI = [
  { q: "[Primary Entrance] Fill in the missing letter: SCH__OL", opts: ["A", "O", "E", "U"], ans: 1 },
  { q: "[Primary Entrance] What is 15 + 12?", opts: ["25", "27", "37", "23"], ans: 1 },
  { q: "[Primary Entrance] Which of these is a domestic animal?", opts: ["Lion", "Goat", "Tiger", "Snake"], ans: 1 },
  { q: "[Primary Entrance] How many days make one week?", opts: ["5 days", "6 days", "7 days", "8 days"], ans: 2 },
  { q: "[Primary Entrance] Opposite of 'BIG' is _____.", opts: ["Tall", "Small", "Wide", "Heavy"], ans: 1 },
  { q: "[Primary Entrance] Multiply: 4 × 5 =", opts: ["9", "15", "20", "25"], ans: 2 },
  { q: "[Primary Entrance] We use our _____ to see.", opts: ["Ears", "Nose", "Eyes", "Hands"], ans: 2 },
  { q: "[Primary Entrance] What color is the sky on a clear day?", opts: ["Green", "Blue", "Red", "Black"], ans: 1 },
  { q: "[Primary Entrance] Count backward: 10, 9, 8, ___", opts: ["6", "7", "5", "11"], ans: 1 },
  { q: "[Primary Entrance] Saying 'Thank you' and 'Please' shows good _____.", opts: ["Manners", "Anger", "Fear", "Noise"], ans: 0 }
];

CBT_BANKS.ENT_JSS1 = [
  { q: "[JSS 1 Common Entrance] Find the value of 3/5 of ₦1,000.", opts: ["₦200", "₦500", "₦600", "₦300"], ans: 2 },
  { q: "[JSS 1 Common Entrance] Choose the word nearest in meaning to 'ASSIST':", opts: ["Refuse", "Help", "Block", "Delay"], ans: 1 },
  { q: "[JSS 1 Common Entrance] Complete the series: 3, 6, 12, 24, ___", opts: ["30", "36", "48", "42"], ans: 2 },
  { q: "[JSS 1 Common Entrance] Which planet is closest to the Sun?", opts: ["Earth", "Mars", "Mercury", "Venus"], ans: 2 },
  { q: "[JSS 1 Common Entrance] Convert 2.5 kilograms to grams.", opts: ["25 g", "250 g", "2,500 g", "25,000 g"], ans: 2 },
  { q: "[JSS 1 Common Entrance] 'The boy ran quickly.' What part of speech is 'quickly'?", opts: ["Noun", "Verb", "Adjective", "Adverb"], ans: 3 },
  { q: "[JSS 1 Common Entrance] Who is the current Governor/Head of Benue State administration?", opts: ["Local Chairman", "State Governor", "Senator", "Councilor"], ans: 1 },
  { q: "[JSS 1 Common Entrance] A triangle with all three sides equal is called _____.", opts: ["Isosceles", "Scalene", "Equilateral", "Right-angled"], ans: 2 },
  { q: "[JSS 1 Common Entrance] BOOK is to READ as FOOD is to _____.", opts: ["Cook", "Eat", "Buy", "Plate"], ans: 1 },
  { q: "[JSS 1 Common Entrance] Which gas do plants take in during photosynthesis?", opts: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], ans: 1 },
  { q: "[JSS 1 Common Entrance] Find the average of 10, 15, 20, and 15.", opts: ["12", "15", "18", "20"], ans: 1 },
  { q: "[JSS 1 Common Entrance] Choose the correctly spelt word:", opts: ["Occassion", "Occasion", "Ocasion", "Occation"], ans: 1 }
];

CBT_BANKS.ENT_SSS1 = [
  { q: "[SSS 1 Entrance] Solve for y: 2(y + 3) = 18", opts: ["y = 4", "y = 6", "y = 7.5", "y = 12"], ans: 1 },
  { q: "[SSS 1 Entrance] Choose the correct option: 'She is the _____ of the two sisters.'", opts: ["tallest", "taller", "more tall", "most tall"], ans: 1 },
  { q: "[SSS 1 Entrance] The chemical formula for water is _____.", opts: ["CO₂", "H₂O", "NaCl", "O₂"], ans: 1 },
  { q: "[SSS 1 Entrance] Calculate the area of a circle of radius 7 cm (Take π = 22/7).", opts: ["44 cm²", "154 cm²", "49 cm²", "22 cm²"], ans: 1 },
  { q: "[SSS 1 Entrance] Which arm of government enforces laws in Nigeria?", opts: ["Legislature", "Judiciary", "Executive", "Electoral Commission"], ans: 2 },
  { q: "[SSS 1 Entrance] Energy possessed by a body in motion is _____ energy.", opts: ["Potential", "Kinetic", "Chemical", "Thermal"], ans: 1 },
  { q: "[SSS 1 Entrance] Opposite in meaning to 'GENEROUS':", opts: ["Kind", "Stingy", "Wealthy", "Humble"], ans: 1 },
  { q: "[SSS 1 Entrance] Factorize: 2x² - 8", opts: ["2(x - 2)(x + 2)", "2(x - 4)", "(2x - 2)(x + 4)", "2x(x - 4)"], ans: 0 },
  { q: "[SSS 1 Entrance] The green pigment in plant leaves is called _____.", opts: ["Hemoglobin", "Chlorophyll", "Carotene", "Melanin"], ans: 1 },
  { q: "[SSS 1 Entrance] Which Nigerian city is the Federal Capital Territory?", opts: ["Lagos", "Abuja", "Kaduna", "Port Harcourt"], ans: 1 },
  { q: "[SSS 1 Entrance] Probability of getting a head when tossing a fair coin once:", opts: ["1/4", "1/2", "1", "0"], ans: 1 },
  { q: "[SSS 1 Entrance] Direct exchange of goods for goods without money is _____.", opts: ["Credit", "Trade by barter", "Inflation", "Commerce"], ans: 1 }
];
