let signupBtn = document.getElementById("signup-btn");
let loginBtn = document.getElementById("login-btn");
let signupForm = document.getElementById("signup-form-container");
let loginForm = document.getElementById("login-form-container");

//  signup function
function signup() {
    signupForm.style.display = "flex";
    signupBtn.style.backgroundColor = "#006d77";
    loginForm.style.display = "none";
    loginBtn.style.backgroundColor = "#83c5be";
}

// login function
function login() {
    loginForm.style.display = "flex";
    loginBtn.style.backgroundColor = "#006d77";
    signupForm.style.display = "none";
    signupBtn.style.backgroundColor = "#83c5be";
}