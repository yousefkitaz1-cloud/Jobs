import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword,
         createUserWithEmailAndPassword,
         sendPasswordResetEmail } from 'firebase/auth';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAPHMjvuzoX2sL4dmxl-wRFSPkzoyV19mQ",
  authDomain: "jobs-app-38dab.firebaseapp.com",
  projectId: "jobs-app-38dab",
  storageBucket: "jobs-app-38dab.firebasestorage.app",
  messagingSenderId: "1050580196807",
  appId: "1:1050580196807:web:07674238a8629df07bcde2",
  measurementId: "G-JPGZYL4SGX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const registerUser = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const resetPassword = (email) =>
  sendPasswordResetEmail(auth, email);

