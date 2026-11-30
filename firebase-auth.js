import { auth, db, firebaseReady } from "./firebase-config.js";
import {
  GoogleAuthProvider,
  RecaptchaVerifier,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const gate = document.getElementById("authGate");
const shell = document.getElementById("app-shell");
const loginPanel = document.getElementById("authLogin");
const deniedPanel = document.getElementById("accessDenied");
const message = document.getElementById("authMessage");
const configWarning = document.getElementById("configWarning");
let recaptcha = null;
let phoneConfirmation = null;

function setMessage(text) {
  message.textContent = text || "";
}
function friendlyError(error) {
  const code = error?.code || "";
  const messages = {
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/user-not-found": "No account was found for those details.",
    "auth/wrong-password": "The email or password is incorrect.",
    "auth/invalid-phone-number": "Enter a phone number with its country code, for example +2348012345678.",
    "auth/too-many-requests": "Too many attempts. Wait a while before trying again.",
    "auth/popup-closed-by-user": "The Google sign-in window was closed before completion.",
    "auth/unauthorized-domain": "This website domain is not authorised in Firebase Authentication settings."
  };
  return messages[code] || error?.message || "Sign-in could not be completed. Check your Firebase settings and try again.";
}
function showLogin() {
  gate.style.display = "grid";
  shell.style.display = "none";
  loginPanel.style.display = "block";
  deniedPanel.style.display = "none";
}
function showDenied(user) {
  gate.style.display = "grid";
  shell.style.display = "none";
  loginPanel.style.display = "none";
  deniedPanel.style.display = "block";
  document.getElementById("pendingUid").textContent = user.uid;
}
function showWorkspace(user) {
  gate.style.display = "none";
  shell.style.display = "grid";
  const avatar = document.getElementById("adminAvatar");
  if (avatar) avatar.textContent = (user.displayName || user.email || user.phoneNumber || "M").trim().charAt(0).toUpperCase();
}
async function verifyAdmin(user) {
  const adminRef = doc(db, "admins", user.uid);
  const adminSnapshot = await getDoc(adminRef);
  return adminSnapshot.exists() && adminSnapshot.data()?.active === true;
}
async function handleAuthError(error) {
  setMessage(friendlyError(error));
}
async function clearRecaptcha() {
  if (recaptcha) {
    try { recaptcha.clear(); } catch (_) {}
    recaptcha = null;
  }
}

if (!firebaseReady) {
  showLogin();
  configWarning.hidden = false;
  document.getElementById("emailLogin").addEventListener("submit", (event) => {
    event.preventDefault();
    setMessage("Add the real Firebase Web App values to firebase-config.js first.");
  });
  ["googleLogin", "sendPhoneCode"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", (event) => {
      if (id === "emailLogin") event.preventDefault();
      setMessage("Add the real Firebase Web App values to firebase-config.js first.");
    });
  });
} else {
  document.getElementById("emailLogin").addEventListener("submit", async (event) => {
    event.preventDefault();
    setMessage("");
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;
    try { await signInWithEmailAndPassword(auth, email, password); }
    catch (error) { await handleAuthError(error); }
  });

  document.getElementById("googleLogin").addEventListener("click", async () => {
    setMessage("");
    try { await signInWithPopup(auth, new GoogleAuthProvider()); }
    catch (error) { await handleAuthError(error); }
  });

  document.getElementById("sendPhoneCode").addEventListener("click", async () => {
    setMessage("");
    const phone = document.getElementById("adminPhone").value.trim();
    if (!phone.startsWith("+")) {
      setMessage("Include the country code, for example +2348012345678.");
      return;
    }
    try {
      await clearRecaptcha();
      recaptcha = new RecaptchaVerifier(auth, "recaptcha-container", { size: "normal" });
      await recaptcha.render();
      phoneConfirmation = await signInWithPhoneNumber(auth, phone, recaptcha);
      document.getElementById("otpArea").hidden = false;
      setMessage("Verification code sent. Check your phone.");
    } catch (error) {
      await clearRecaptcha();
      await handleAuthError(error);
    }
  });

  document.getElementById("verifyPhoneCode").addEventListener("click", async () => {
    setMessage("");
    const code = document.getElementById("phoneCode").value.trim();
    if (!phoneConfirmation || !code) {
      setMessage("Enter the SMS verification code first.");
      return;
    }
    try {
      await phoneConfirmation.confirm(code);
      phoneConfirmation = null;
      await clearRecaptcha();
    } catch (error) { await handleAuthError(error); }
  });

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      showLogin();
      return;
    }
    try {
      if (await verifyAdmin(user)) showWorkspace(user);
      else showDenied(user);
    } catch (error) {
      showLogin();
      setMessage("Could not verify administrator permissions. Check the Firestore security rules.");
    }
  });
}

async function logout() {
  if (auth) {
    await clearRecaptcha();
    await signOut(auth);
  }
}
document.getElementById("adminSignOut")?.addEventListener("click", logout);
document.getElementById("deniedSignOut")?.addEventListener("click", logout);
document.getElementById("copyUid")?.addEventListener("click", async () => {
  const uid = document.getElementById("pendingUid").textContent;
  try {
    await navigator.clipboard.writeText(uid);
    setMessage("UID copied.");
  } catch (_) {
    setMessage("Select and copy the UID shown above.");
  }
});
