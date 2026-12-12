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
