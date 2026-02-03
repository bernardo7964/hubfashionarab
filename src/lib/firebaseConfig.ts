import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

export const firebaseConfig = {
  apiKey: "AIzaSyBHKqnliv8XjN2KOYdAKBjs5SbiEc4zlFw",
  authDomain: "bxosyet.firebaseapp.com",
  databaseURL: "https://bxosyet-default-rtdb.firebaseio.com",
  projectId: "bxosyet",
  storageBucket: "bxosyet.firebasestorage.app",
  messagingSenderId: "568015571544",
  appId: "1:568015571544:web:31f68ec386386f1127182d"
};

// Safe initialization (Prevents "Firebase App already exists" error)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Export services
export const auth = getAuth(app);
export const db = getDatabase(app);
