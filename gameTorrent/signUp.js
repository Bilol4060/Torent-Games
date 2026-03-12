import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

let emailInput = document.querySelector("#inp_1")
let passwordInput = document.querySelector("#password")
let btn2 = document.querySelector("#btn_1")
let googleBtn = document.querySelector("#google")

export let googleUser = null

const firebaseConfig = {
    apiKey: "AIzaSyA4UOGbIPB2YGKqIyQWQJRIN6Xmqfmqayg",
    authDomain: "torent-games.firebaseapp.com",
    projectId: "torent-games",
    storageBucket: "torent-games.firebasestorage.app",
    messagingSenderId: "624406407072",
    appId: "1:624406407072:web:35a13527875963501566c5"
};


const app = initializeApp(firebaseConfig);
const provider = new GoogleAuthProvider();
const auth = getAuth(app);

function signin() {
    let email = emailInput.value
    let password = passwordInput.value
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            let user = userCredential.user;
            console.log(user);
            googleUser = user
            localStorage.setItem("googleUser", JSON.stringify(user))
            if (user) {
                window.location.href = "signIn.html"
            }
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;

            console.log(errorCode, errorMessage);
        })
}

signin()

function signInWithGoogle() {
    signInWithPopup(auth, provider)
        .then((result) => {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;
            const user = result.user;
            console.log(token);
            console.log(user);

            if (user) {
                window.location.href = "admin/admin.html"
            }
        }).catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            const email = error.customData.email;
            const credential = GoogleAuthProvider.credentialFromError(error);
        });

}




googleBtn.addEventListener("click", signInWithGoogle)
btn2.addEventListener("click", signin)