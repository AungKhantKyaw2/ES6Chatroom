 // Import the functions you need from the SDKs you need
 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
 import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
 import { getAuth,GoogleAuthProvider  } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

 // TODO: Add SDKs for Firebase products that you want to use
 // https://firebase.google.com/docs/web/setup#available-libraries

 // Your web app's Firebase configuration
 const firebaseConfig = {
   apiKey: "AIzaSyC_MbFFAnrfHhaUI95NoBr3ZmWslReCyL4",
   authDomain: "my-es6-2-project.firebaseapp.com",
   projectId: "my-es6-2-project",
   storageBucket: "my-es6-2-project.firebasestorage.app",
   messagingSenderId: "449768085897",
   appId: "1:449768085897:web:b5340b87da0bbe8c7d2958"
 };

 // Initialize Firebase
 const app = initializeApp(firebaseConfig);
 export const db= getFirestore(app);
 export const auth = getAuth(app);
 export const provider = new GoogleAuthProvider();
