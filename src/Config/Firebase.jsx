import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDjPT4TKJ6Y-hZH4C8bxVtqGxJOMpykwMQ",
  authDomain: "reactapp-auth-7e9dd.firebaseapp.com",
  projectId: "reactapp-auth-7e9dd",
  storageBucket: "reactapp-auth-7e9dd.firebasestorage.app",
  messagingSenderId: "352341748702",
  appId: "1:352341748702:web:0b3638361d607ca0508b4f"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export { auth , db };