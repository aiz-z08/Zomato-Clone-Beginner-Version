// Fade-in animation on scroll
const elements = document.querySelectorAll("p, h2, img");

elements.forEach(el => {
    el.classList.add("fade-in");
});

function revealOnScroll() {
    elements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// Button hover animation (nav links)
const links = document.querySelectorAll("header ul li a");

links.forEach(link => {
    link.addEventListener("mouseover", () => {
        link.style.transform = "scale(1.1)";
    });

    link.addEventListener("mouseout", () => {
        link.style.transform = "scale(1)";
    });
});


// Smooth typing effect for the main heading
const heading = document.querySelector("main p");
const text = heading.textContent;
heading.textContent = "";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        heading.textContent += text.charAt(i);
        i++;
        setTimeout(typeEffect, 30);
    }
}

window.onload = typeEffect;
