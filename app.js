import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";



const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("registerBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;


  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    document.getElementById("status").innerText = "Zarejestrowano jako: " + userCredential.user.email;
    setTimeout(() => {
      window.location.href = "dashboard.html"; }, 1500);
  } catch (error) {
    document.getElementById("status").innerText = "Błąd rejestracji:" + error.message;
  }
});

document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  if (!email || !password) {
    statusEl.innerText = "Wypełnij wszystkie pola.";
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    document.getElementById("status").innerText = " Zalogowano jako: " + userCredential.user.email;
  } catch (error) {
    const errorlogin ={ "auth/user-not-found": "Nie znaleziono użytkownika o tym e-mailu.",
      "auth/wrong-password": "Nieprawidłowe hasło.",
      "auth/invalid-email": "Nieprawidłowy format e-maila.",
      "auth/user-disabled": "To konto zostało zablokowane.",
      "auth/too-many-requests": "Zbyt wiele prób. Spróbuj ponownie za chwilę.",
      "auth/invalid-credential": "Nieprawidłowe dane logowania.",
      "auth/network-request-failed": "Brak połączenia z internetem.",
    };
    const msg = errorlogin[error.code] || error.message;
    document.getElementById("status").innerText = "Błąd logowania: " + msg
  }
});


onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("status").innerText = "";
  }
});
