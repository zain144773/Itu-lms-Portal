import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDkTEtN3TsSr2rRvwLOl9CYG5bl0iLS3zk",
  authDomain: "itu-lms-19ab3.firebaseapp.com",
  projectId: "itu-lms-19ab3",
  storageBucket: "itu-lms-19ab3.firebasestorage.app",
  messagingSenderId: "768867635151",
  appId: "1:768867635151:web:d2a5d43d0e06ff2b900cba"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);