import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {
  if (!user) return (location.href = "index.html");
  const snap = await getDoc(doc(db, "users", user.uid));
  const isInstructor = snap.data()?.role === "instructor";
  document.querySelectorAll(".instructor-only").forEach((el) => (el.hidden = !isInstructor));
});