// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration

const firebaseConfig = {
    apiKey: "AIzaSyD-DlHUWXEdtgLxiqwM4tzumqG1j-MzkTA",
    authDomain: "ez-coffee-2bf21.firebaseapp.com",
    databaseURL: "https://ez-coffee-2bf21-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "ez-coffee-2bf21",
    storageBucket: "ez-coffee-2bf21.appspot.com",
    messagingSenderId: "315061625926",
    appId: "1:315061625926:web:8fd23b064ce1ec68631647",
    measurementId: "G-Z77PV28YJ8"
  };
 
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export default app;