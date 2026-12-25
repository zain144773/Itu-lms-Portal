import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);
const show = (text) => ($("message").textContent = text);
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
  if (!name) return show("Please enter your name");
  registering = true;
  try {
    const result = await createUserWithEmailAndPassword(auth, email, $("password").value);
    await setDoc(doc(db, "users", result.user.uid), { name, email, role: "student" });
    await showUser(result.user);
    show("Account created");
  } catch (error) {
    show(error.message);
  }
  registering = false;
};

$("loginBtn").onclick = async () => {
  try {
    await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value);
    show("");
  } catch (error) {
    show(error.message);
  }
};

$("logoutBtn").onclick = () => {
  show("");
  signOut(auth);
};

$("resetBtn").onclick = async () => {
  const email = $("email").value.trim();
  if (!email) return show("Please enter your email first");
  try {
    await sendPasswordResetEmail(auth, email);
    show("If an account exists, a reset email will be sent. Check your spam folder too.");
  } catch (error) {
    show(error.message);
  }
};

onAuthStateChanged(auth, (user) => {
  if (!registering) showUser(user);
});