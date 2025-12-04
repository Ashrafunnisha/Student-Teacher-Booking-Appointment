// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyAUp9KYLiOTZYyWKfMNyq28lsBilN5-GDY",
    authDomain: "teacher-booking-c472c.firebaseapp.com",
    projectId: "teacher-booking-c472c",
    storageBucket: "teacher-booking-c472c.firebasestorage.app",
    messagingSenderId: "514263172100",
    appId: "1:514263172100:web:24521950f16552713c2151",
    measurementId: "G-HCY2NY0L0G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
