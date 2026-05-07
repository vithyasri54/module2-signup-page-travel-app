document.addEventListener("DOMContentLoaded", function() {
    var signupform = document.getElementById("signupform");
    if (signupform) {
        signupform.addEventListener("submit", function(e) {
            e.preventDefault();
             
            let name = document.getElementById("name").value;
    

            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;
            let location = document.getElementById("location").value;
            let password = document.getElementById("password").value;
            let confirm = document.getElementById("confirmpassword").value;

            let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            let alphaPattern = /^[A-Za-z\s]+$/; 
            let pwdPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; 

            document.querySelectorAll("small").forEach(e => e.innerText = "");

            if (name.trim() === "") {
        document.getElementById("nameerror").innerText = "Full Name is required";
        return;

    }
           if (email.trim() === "") {
        document.getElementById("emailerror").innerText = "Email is required";
        return;
    }


            if (!email.match(emailPattern)) {
                document.getElementById("emailerror").innerText = "Invalid Email Format";
                return;
            }
            if (phone.length !== 10 || isNaN(phone)) {
                document.getElementById("phoneerror").innerText = "Phone must be 10 digits";
                return;
            }
            if (!location.match(alphaPattern)) {
                document.getElementById("locationerror").innerText = "Location must contain only alphabets";
                return;
            }
            if (!password.match(pwdPattern)) {
                document.getElementById("passworderror").innerText = "Min 8 chars with letters and numbers";
                return;
            }
            if (password !== confirm) {
                document.getElementById("confirmerror").innerText = "Passwords do not match";
                return;
            }

            localStorage.setItem("userEmail", email);
            localStorage.setItem("userPassword", password);
            alert("Signup Successful👏");
            window.location.href = "signin.html";
        });
    }   
    var signinform = document.getElementById("signinform");
    if (signinform) {
        signinform.addEventListener("submit", function(e) {
            e.preventDefault();
            let email = document.getElementById("login-email").value;
            let password = document.getElementById("login-password").value;

            let storedEmail = localStorage.getItem("userEmail");
            let storedPassword = localStorage.getItem("userPassword");

            if (email === storedEmail && password === storedPassword) {
                alert("Login Successful👏");
        
                window.location.href = "https://vithyasrisubramaniyan.github.io/module1-wonderway-travel-sites/";
            } else {
                alert("Only registered users can sign in!"); 
            }
        });
    }

    window.togglePassword = function() {
        let p = document.getElementById("password");
        let cp = document.getElementById("confirmpassword");
        p.type = p.type === "password" ? "text" : "password";
        cp.type = cp.type === "password" ? "text" : "password";
    }

    window.toggleloginPassword = function() {
        let p = document.getElementById("login-password");
        p.type = p.type === "password" ? "text" : "password";
    }
});