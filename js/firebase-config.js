import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyApO6bj147OVOKLBxO1ACivY3fPnHllcGU",
  authDomain: "salvage-academy-jootar.firebaseapp.com",
  projectId: "salvage-academy-jootar",
  storageBucket: "salvage-academy-jootar.firebasestorage.app",
  messagingSenderId: "594553465959",
  appId: "1:594553465959:web:f83f58273475c223de78c2",
  measurementId: "G-T5QD3ZXQST"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
