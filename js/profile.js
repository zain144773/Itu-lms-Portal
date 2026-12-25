import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);

onAuthStateChanged(auth, async (user) => {
  if (!user) return;
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return ($("message").textContent = "Profile data nahi mila");

  const data = snap.data();
  $("email").textContent = data.email;
  $("role").textContent = data.role;
  $("name").value = data.name;
  $("saveBtn").disabled = false;

  $("saveBtn").onclick = async () => {
    const name = $("name").value.trim();
    if (!name) return ($("message").textContent = "Name likhein");
    try {
      await updateDoc(ref, { name });
      $("message").textContent = "Save ho gaya";
    } catch (error) {
      $("message").textContent = error.message;
    }
  };
});