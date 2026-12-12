import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAxSMODsN3Hbo2CYmuek2D1C-LjI4JvbZ8",
  authDomain: "jobnest-a0e02.firebaseapp.com",
  projectId: "jobnest-a0e02",
  storageBucket: "jobnest-a0e02.firebasestorage.app",
  messagingSenderId: "663868989114",
  appId: "1:663868989114:web:033824e15f94b815822c83",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
