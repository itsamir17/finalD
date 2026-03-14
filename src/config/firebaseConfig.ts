import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCsyy8OIqV3NtWu0idlJDfE8290g9k_2Vs",
  authDomain: "chatbotaaa-e5688.firebaseapp.com",
  projectId: "chatbotaaa-e5688",
  storageBucket: "chatbotaaa-e5688.firebasestorage.app",
  messagingSenderId: "383792929764",
  appId: "1:383792929764:web:719047ba001cc4d0bbc5f1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

export default app;