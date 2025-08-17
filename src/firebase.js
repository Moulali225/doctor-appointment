
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAkY8wqfiRsd0HkpiUYViriQQxems6HtSM",
  authDomain: "doctor-appointment-94044.firebaseapp.com",
  projectId: "doctor-appointment-94044",
  storageBucket: "doctor-appointment-94044.appspot.com",
  messagingSenderId: "427020377841",
  appId: "1:427020377841:web:xxxxxxx"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
