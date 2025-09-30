import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js';
import { getDatabase, ref, push, onValue, set, remove } from 'https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js';

const firebaseConfig = {
    apiKey: "AIzaSyCnojvJ_hGZJAf04sCuxclcCn66hPwZsU4",
    authDomain: "article-25-179a0.firebaseapp.com",
    projectId: "article-25-179a0",
    storageBucket: "article-25-179a0.appspot.com",
    messagingSenderId: "227603184743",
    appId: "1:227603184743:web:1443a9d8a704d83ee528c2",
    measurementId: "G-2X5VZQM8FH",
    databaseURL: "https://article-25-179a0-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, onValue, set, remove };

  // // Import the functions you need from the SDKs you need
  // import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
  // import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-analytics.js";
  // // TODO: Add SDKs for Firebase products that you want to use
  // // https://firebase.google.com/docs/web/setup#available-libraries

  // // Your web app's Firebase configuration
  // // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  // const firebaseConfig = {
  //   apiKey: "AIzaSyCnojvJ_hGZJAf04sCuxclcCn66hPwZsU4",
  //   authDomain: "article-25-179a0.firebaseapp.com",
  //   projectId: "article-25-179a0",
  //   storageBucket: "article-25-179a0.firebasestorage.app",
  //   messagingSenderId: "227603184743",
  //   appId: "1:227603184743:web:1443a9d8a704d83ee528c2",
  //   measurementId: "G-2X5VZQM8FH"
  // };

  // // Initialize Firebase
  // const app = initializeApp(firebaseConfig);
  // const analytics = getAnalytics(app);


