console.log("Js is working");

const form = document.querySelector("#form")  //
const userEmail = document.querySelector("#userEmail")
const userPassword = document.querySelector("#userPassword")
const error = document.querySelector(".error")
const success = document.querySelector(".success")

form.addEventListener("submit", function(e){
    e.preventDefault();

    let email = userEmail.value;
    let password = userPassword.value;

    if(!email && !password){
        error.textContent= "Please fill all fields";
        return;
    }

    if(!email.includes("@")){
        error.textContent="please enter a valid email";
        return;
    }

    if(password.length <6) {
        error.textContent="password must be at least 6 characters";
        return;
    }

    alert("Login successfull, redirecting to dashboard.")
        // success.textContent = "Login successfull";
        error.textContent = "";
        email.textContent = "";
        password.textContent = "";

})