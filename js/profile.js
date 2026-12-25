import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, getDoc, setDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);

onAuthStateChanged(auth, async (user) => {
  if (!user) return;
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);

  let data = snap.data();
  if (!data) {
    data = { name: user.email.split("@")[0], email: user.email, role: "student" };
    await setDoc(ref, data);
  }

  $("email").textContent = data.email;
  $("role").textContent = data.role;
  $("name").value = data.name;
  $("saveBtn").disabled = false;

  $("saveBtn").onclick = async () => {
    const name = $("name").value.trim();
    if (!name) return ($("message").textContent = "Please enter your name");
    try {
      await updateDoc(ref, { name });
      $("message").textContent = "Saved successfully";
    } catch (error) {
      $("message").textContent = error.message;
    }
  };
});