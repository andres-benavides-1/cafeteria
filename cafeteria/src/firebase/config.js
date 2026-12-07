import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Copia estos valores desde Firebase Console > Configuración del proyecto > Tu app web
const firebaseConfig = {
  apiKey: "AIzaSyDxUNFTAwPWnEUCtf8C2UVGnmb1bUzj7dU",
  authDomain: "parcialproweb.firebaseapp.com",
  projectId: "parcialproweb",
  storageBucket: "parcialproweb.firebasestorage.app",
  messagingSenderId: "63550182270",
  appId: "1:63550182270:web:73cb2a292e4a3b204ed92f",
  measurementId: "G-MZ8YVFQ0GY"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);