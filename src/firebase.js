// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  
  apiKey: "AIzaSyBVGTxAT0RD4S43YKVt4frw0N2i5YQeWBs", // Replace with your actual API key
  authDomain: "japan-tour-app-210ad.firebaseapp.com",
  projectId: "japan-tour-app-210ad",
  storageBucket: "japan-tour-app-210ad.firebasestorage.app",
  messagingSenderId: "956558625726",
  appId: "1:956558625726:web:90b1f73214684c6a6e47ef",
  measurementId: "G-W31WTGHT3S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);