import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);
let registering = false;

async function showUser(user) {
  $("forms").hidden = !!user;
  $("userBox").hidden = !user;
  if (!user) return;
  const snap = await getDoc(doc(db, "users", user.uid));
  const data = snap.data();
  $("welcome").textContent = data
    ? `Welcome ${data.name} (${data.role})`
    : `Welcome ${user.email}`;
}

$("registerBtn").onclick = async () => {
  const name = $("name").value.trim();
  const email = $("email").value.trim();
  if (!name) return ($("message").textContent = "Name likhein");
  registering = true;
  try {
    const result = await createUserWithEmailAndPassword(auth, email, $("password").value);
    await setDoc(doc(db, "users", result.user.uid), { name, email, role: "student" });
    await showUser(result.user);
    $("message").textContent = "Account ban gaya";
  } catch (error) {
    $("message").textContent = error.message;
  }
  registering = false;
};

$("loginBtn").onclick = async () => {
  try {
    await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value);
    $("message").textContent = "";
  } catch (error) {
    $("message").textContent = error.message;
  }
};

$("logoutBtn").onclick = () => {
  $("message").textContent = "";
  signOut(auth);
};

onAuthStateChanged(auth, (user) => {
  if (!registering) showUser(user);
});import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

$("resetBtn").onclick = async () => {
  const email = $("email").value.trim();
  if (!email) return ($("message").textContent = "Pehle email likhein");
  try {
    await sendPasswordResetEmail(auth, email);
    $("message").textContent = "Agar account hai to reset email aa jayegi. Spam bhi check karein.";
  } catch (error) {
    $("message").textContent = error.message;
  }
};