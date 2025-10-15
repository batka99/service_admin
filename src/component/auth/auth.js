
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, } from "firebase/auth";
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDc0xKCsFod-w8OdhIP5acm4QMfUAfYRlQ",
  authDomain: "drink-b4747.firebaseapp.com",
  databaseURL: "https://drink-b4747-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "drink-b4747",
  storageBucket: "drink-b4747.appspot.com",
  messagingSenderId: "362575237237",
  appId: "1:362575237237:web:b32de6300afc4c82f6683c",
  measurementId: "G-4RF2BW1DKD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// export default app;
export default getFirestore(app);
const db = getFirestore(app);

export { db };  // Export the Firestore instance