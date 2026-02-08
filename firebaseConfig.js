// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAOYAnGC_IGDoTKcKL5PnshFX8BMf_9H_A",
    authDomain: "to-do-c8899.firebaseapp.com",
    projectId: "to-do-c8899",
    storageBucket: "to-do-c8899.firebasestorage.app",
    messagingSenderId: "36336553675",
    appId: "1:36336553675:web:2f900b54b7ff661454954e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);