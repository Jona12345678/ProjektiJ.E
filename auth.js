let showButtons = document.querySelectorAll(".show-password");

showButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let id = button.dataset.input;

        let password = document.getElementById(id);

        if (password.type === "password") {

            password.type = "text";
            button.textContent = "Hide";

        } else {

            password.type = "password";
            button.textContent = "Show";
        }
    });
});

let registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let firstName = document.getElementById("first-name").value;
        let lastName = document.getElementById("last-name").value;
        let email = document.getElementById("register-email").value;
        let birthDate = document.getElementById("birth-date").value;
        let style = document.getElementById("style").value;

        let gender = document.querySelector(
            'input[name="gender"]:checked'
        );

        let password = document.getElementById("register-password").value;
        let confirmPassword = document.getElementById("confirm-password").value;

        let message = document.getElementById("register-message");

        if (password.length < 6) {

            message.textContent = "Password must have at least 6 characters.";
            return;
        }

        if (password !== confirmPassword) {

            message.textContent = "Passwords do not match!";
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let exists = false;

        for (let i = 0; i < users.length; i++) {

            if (users[i].email === email) {
                exists = true;
            }
        }

        if (exists) {

            message.textContent = "Email already registered!";
            return;
        }

        let newUser = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            birthDate: birthDate,
            style: style,
            gender: gender.value,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        message.textContent = "Registration successful!";

        registerForm.reset();
    });
}

let loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("login-email").value;
        let password = document.getElementById("login-password").value;

        let message = document.getElementById("login-message");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let found = false;

        for (let i = 0; i < users.length; i++) {

            if (users[i].email === email &&
                users[i].password === password) {

                found = true;
                sessionStorage.setItem("loggedIn", "yes");
                sessionStorage.setItem("userName", users[i].firstName);
            }
        }

        if (found) {

            message.textContent = "Welcome to Rinesecoutoure!";

            loginForm.reset();

        } else {

            message.textContent = "Incorrect email or password!";
        }
    });
}
