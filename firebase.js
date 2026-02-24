import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:  "AIzaSyAjFO2ZesA-vUjZfC9Rqt93PgAyXuCST-8",
  authDomain:"labtech-careers.firebaseapp.com",
  projectId: "labtech-careers",
  storageBucket: "labtech-careers.firebasestorage.app",
  messagingSenderId: "78681625687",
  appId:"1:78681625687:web:182541cbf6e60519c2ff12"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
