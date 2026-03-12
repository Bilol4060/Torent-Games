import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyA4UOGbIPB2YGKqIyQWQJRIN6Xmqfmqayg",
    authDomain: "torent-games.firebaseapp.com",
    projectId: "torent-games",
    storageBucket: "torent-games.firebasestorage.app",
    messagingSenderId: "624406407072",
    appId: "1:624406407072:web:35a13527875963501566c5"
};

const app = initializeApp(firebaseConfig);
let auth = getAuth(app);

let inp1 = document.querySelector("#inp_1")
let passwordinp = document.querySelector("#password")
let btn1 = document.querySelector("#btn_1")




