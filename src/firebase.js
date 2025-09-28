// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAoOYaVE_t5p5zAGyT68hwjVXwQ3pIzjWw",
  authDomain: "nm--clone.firebaseapp.com",
  projectId: "nm--clone",
  storageBucket: "nm--clone.firebasestorage.app",
  messagingSenderId: "25356251298",
  appId: "1:25356251298:web:7cbbc548a3cc1ca18aa7fb",
  measurementId: "G-Q3EFEL1KG5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
