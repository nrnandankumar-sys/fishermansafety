import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBVtxV01e486BAXokvbpGs9VyhnOms4p70",
  authDomain: "fishermansafety-e1596.firebaseapp.com",
  projectId: "fishermansafety-e1596",
  storageBucket: "fishermansafety-e1596.firebasestorage.app",
  messagingSenderId: "68824480320",
  appId: "1:68824480320:web:082f6d22c746ab159f3da5",
  measurementId: "G-DX7JR546HK"
};

// Initialize once and export the shared instances.
// (Previously every file called initializeApp() itself; on pages that
// loaded more than one Firebase-using script this threw a
// "Firebase App named '[DEFAULT]' already exists" error.)
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
