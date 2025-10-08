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

//  Validation of SignUp form
let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let registerBtn = document.getElementById("registeration-btn");
registerBtn.onclick = (event) => {
    event.preventDefault();
    if(username.value.trim() === ""){
        alert("Enter your name");
        return;
    }
    else if(email.value.trim() === ""){
        alert("Enter an Email address");
        return;
    }
    else if(!email.value.includes("@")){
        alert("Please enter a valid Email address");
        return;
    }
    else if(password.value.trim() === ""){
        alert("Enter a strong password");
        return;
    }
    else {
        //  Storing in Local storage
        let users = JSON.parse(localStorage.getItem("users")) || [];

        let newUser = {
            userName : username.value,
            userEmail: email.value,
            userPassword: password.value
        };
        
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        
        alert("Registration successful!");
    }
}

//  Login form
let loginEmail = document.getElementById("login-email");
let loginPass = document.getElementById("login-password");
let loginFormBtn = document.getElementById("login-form-btn");
loginFormBtn.onclick = (event) => {
    event.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(newUser =>
        newUser.userEmail === loginEmail.value && newUser.userPassword === loginPass.value
    );

    if(validUser) {
        alert("Login Successful! Welcome", validUser.userName);
        localStorage.setItem("loggedInUser", JSON.stringify(validUser))
    }
    else {
        alert("Email or password is invalid!");
    }
}