let slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(number) {

    slides[current].classList.remove("active");

    current = number;

    if (current >= slides.length) {
        current = 0;
    }

    if (current < 0) {
        current = slides.length - 1;
    }

    slides[current].classList.add("active");
}

let next = document.getElementById("next");

if (next) {
    next.addEventListener("click", function() {
        showSlide(current + 1);
    });
}

let previous = document.getElementById("prev");

if (previous) {
    previous.addEventListener("click", function() {
        showSlide(current - 1);
    });
}

if (slides.length > 0) {
    setInterval(function() {
        showSlide(current + 1);
    }, 5000);
}
