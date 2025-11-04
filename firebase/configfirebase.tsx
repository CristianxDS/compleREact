// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyArRWBlb1mqhVNyLlrO9d3BQt5G99BtQjk",
  authDomain: "app-crud-bbb10.firebaseapp.com",
  databaseURL: "https://app-crud-bbb10-default-rtdb.firebaseio.com",
  projectId: "app-crud-bbb10",
  storageBucket: "app-crud-bbb10.firebasestorage.app",
  messagingSenderId: "357325232613",
  appId: "1:357325232613:web:c96cec97fd40b8fd27370c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase();