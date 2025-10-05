// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDQnx9TLUvyKBGPftrXXgJm0DFeMFmy8Dc",
  authDomain: "ai-travel-planner-d87d3.firebaseapp.com",
  projectId: "ai-travel-planner-d87d3",
  storageBucket: "ai-travel-planner-d87d3.firebasestorage.app",
  messagingSenderId: "249131302893",
  appId: "1:249131302893:web:9abbee6b3c4484a518f1e4",
  measurementId: "G-X83P3ED6D4"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
