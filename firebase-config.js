// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyApO6bj147OVOKLBxO1ACivY3fPnHllcGU",
  authDomain: "salvage-academy-jootar.firebaseapp.com",
  projectId: "salvage-academy-jootar",
  storageBucket: "salvage-academy-jootar.firebasestorage.app",
  messagingSenderId: "594553465959",
  appId: "1:594553465959:web:f83f58273475c223de78c2",
  measurementId: "G-T5QD3ZXQST"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
