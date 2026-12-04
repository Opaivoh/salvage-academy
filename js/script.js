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

function copySchoolAccount() {
  const acct = "2087885554";
  if (navigator.clipboard) navigator.clipboard.writeText(acct);
  const st = document.getElementById("copyAcctStatus");
  if (st) st.textContent = "Account number 2087885554 (UBA) copied!";
}

function submitBankTransferProof(e) {
  e.preventDefault();
  if (!currentLoggedStudent) return;
  const plan = document.getElementById("payPlan").options[document.getElementById("payPlan").selectedIndex].text;
  const amt = Number(document.getElementById("payAmount").value).toLocaleString();
  const sender = document.getElementById("depositorName").value.trim();
  const ref = document.getElementById("bankRef").value.trim() || "Not provided";
  const msg =
    "SALVAGE ACADEMY JOOTAR - FEES TRANSFER PROOF\n" +
    `Student: ${currentLoggedStudent.name} (${currentLoggedStudent.regNo})\n` +
    `Class: ${currentLoggedStudent.class} (${currentLoggedStudent.term})\n` +
    `Purpose: ${plan}\nAmount: NGN ${amt} into UBA 2087885554\nSender: ${sender}\nRef: ${ref}`;
  window.open("https://wa.me" + encodeURIComponent(msg), "_blank");
}

function submitSubjectRegWhatsApp() {
  if (!currentLoggedStudent) return;
  const chk = [...document.querySelectorAll(".subj-chk:checked")];
  if (!chk.length) { alert("Please select at least one subject."); return; }
  const list = chk.map((c, i) => `${i + 1}. [${c.dataset.code}] ${c.dataset.title}`).join("\n");
  const msg =
    "SALVAGE ACADEMY JOOTAR - SUBJECT REGISTRATION\n" +
    `Student: ${currentLoggedStudent.name} (${currentLoggedStudent.regNo})\n` +
    `Class: ${currentLoggedStudent.class} (${currentLoggedStudent.term})\n` +
    `Total: ${chk.length} Subjects\n\n${list}`;
  window.open("https://wa.me" + encodeURIComponent(msg), "_blank");
}

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) {
    nav.classList.toggle("active");
    nav.classList.toggle("show");
  }
}
