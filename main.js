let menu = document.getElementById("menu-toggle");
let nav = document.getElementById("nav-links");

if (menu) {
    menu.addEventListener("click", function() {
        nav.classList.toggle("show");
    });
}


function updateBag() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count += cart[i].quantity;
    }

    let numbers = document.querySelectorAll(".cart-count");

    numbers.forEach(function(number) {
        number.textContent = count;
    });
}

updateBag();

let newsletter = document.getElementById("newsletter-form");

if (newsletter) {
    newsletter.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("newsletter-message").textContent =
            "Thank you for subscribing!";

        newsletter.reset();
    });
}
