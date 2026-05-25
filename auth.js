import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { 
  getAuth, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  deleteDoc 
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

onAuthStateChanged(auth, (user) => {
  const path = window.location.pathname;

  if (!user && !path.endsWith("index.html")) {
    alert("Musisz być zalogowany, aby korzystać z quizu!");
    window.location.href = "index.html";
  }

  if (user && (path.endsWith("index.html"))) {
    window.location.href = "dashboard.html";
  }

  if (user) {
    console.log(" Zalogowany jako:", user.email);
  }
});
  
export async function logout() {
  try {
    await signOut(auth);
    window.location.href = "index.html";
  } catch (error) {
    console.error("Błąd wylogowania:", error);
  }
}

export async function getUserResults() {
  const user = auth.currentUser;
  if (!user) return [];
  const q = query(
    collection(db, "quiz_results"),
    where("uid", "==", user.uid),
    orderBy("createdAt", "desc")
  );
  window.logout = logout;
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function saveQuizResult(score, total, results, quizType, totalTime) {
  const user = auth.currentUser;
  if (!user) return;
  const data = {
    uid: user.uid,
    email: user.email,
    quizType: quizType || "nieznany",
    score,
    total,
    totalTime,
    results: JSON.parse(JSON.stringify(results)),
    createdAt: serverTimestamp()
  };
  const oldResults = await getDocs(query(
  collection(db, "quiz_results"),
  where("uid", "==", user.uid),
  where("quizType", "==", quizType)
));

for (const doc of oldResults.docs) {
  await deleteDoc(doc.ref);
}
  await addDoc(collection(db, "quiz_results"), data);
}

export async function getQuizResults(quizType) {
  const user = auth.currentUser;
  if (!user) return [];

  const q = query(
    collection(db, "quiz_results"),
    where("uid", "==", user.uid),
    where("quizType", "==", quizType)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

window.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
});