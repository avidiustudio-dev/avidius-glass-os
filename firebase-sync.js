/* =========================================================
   AVIDIUS Glass OS — Firebase Auth & Firestore Cloud Sync
   Project: avidius-glass-os (asia-south1, Mumbai)
   ========================================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAyKPHUM3GMFSnQRUrV0cVw-EsG6JilP2Y",
  authDomain: "avidius-glass-os.firebaseapp.com",
  projectId: "avidius-glass-os",
  storageBucket: "avidius-glass-os.firebasestorage.app",
  messagingSenderId: "762990699997",
  appId: "1:762990699997:web:16edabbdc712b512948234",
  measurementId: "G-QLV9YG1B8L",
};

let app;
let auth;
let db;
let currentUser = null;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (err) {
  console.warn("Firebase init skipped:", err);
}

function withTimeout(promise, ms = 10000) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("Request timed out")), ms)),
  ]);
}

function getWorkspaceDoc(uid) {
  return doc(db, "workspaces", uid);
}

export async function loadCloudState(uid) {
  if (!db || !uid) return null;
  const snap = await withTimeout(getDoc(getWorkspaceDoc(uid)), 10000);
  return snap.exists() ? snap.data() : null;
}

export async function saveCloudState(stateSnapshot) {
  if (!db || !currentUser) return false;
  await withTimeout(
    setDoc(
      getWorkspaceDoc(currentUser.uid),
      {
        ...stateSnapshot,
        email: currentUser.email || "",
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
    10000
  );
  return true;
}

export async function signInEmail(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function signUpEmail(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function signInGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
  } catch (err) {
    if (err?.code === "auth/popup-blocked" || err?.code === "auth/operation-not-supported-in-this-environment") {
      await signInWithRedirect(auth, provider);
      return null;
    }
    throw err;
  }
}

export async function logoutUser() {
  if (!auth) return;
  await signOut(auth);
}

export function watchAuth(callback) {
  if (!auth) {
    callback(null);
    return;
  }
  onAuthStateChanged(auth, (user) => {
    currentUser = user;
    callback(user);
  });
}

/* Public Showcase Website CMS Config (public/showcase) */
export async function loadShowcaseConfig() {
  if (!db) return null;
  const snap = await withTimeout(getDoc(doc(db, "public", "showcase")), 10000);
  return snap.exists() ? snap.data() : null;
}

export async function saveShowcaseConfig(cfg) {
  if (!db || !currentUser) return false;
  await withTimeout(
    setDoc(
      doc(db, "public", "showcase"),
      {
        ...cfg,
        updatedBy: currentUser.email || "",
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
    10000
  );
  return true;
}

window.avidiusLoadShowcaseConfig = loadShowcaseConfig;
window.avidiusSaveShowcaseConfig = saveShowcaseConfig;

export function getCurrentUser() {
  return currentUser;
}

/* Expose clean bridge for app.js */
window.AvidiusCloud = {
  watchAuth,
  loadCloudState,
  saveCloudState,
  signInEmail,
  signUpEmail,
  signInGoogle,
  logoutUser,
  getCurrentUser,
  projectId: firebaseConfig.projectId,
};
