// Smooth scroll untuk semua link navbar
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Animasi muncul saat scroll
const cards = document.querySelectorAll(
    ".project-card, .skill-card, .contact-card"
);

function revealCards() {
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        const screenPosition = window.innerHeight - 100;

        if (position < screenPosition) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}

// Set kondisi awal
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

// Efek mengetik pada teks profesi
const text = "Frontend Web Developer";
const typingElement = document.querySelector(".hero h2");

let index = 0;

typingElement.textContent = "";

function typingEffect() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typingEffect, 100);
    }
}

window.addEventListener("load", typingEffect);

// Navbar berubah saat scroll
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.padding = "15px 10%";
        header.style.background = "rgba(2, 6, 23, 0.95)";
    } else {
        header.style.padding = "20px 10%";
        header.style.background = "rgba(15, 23, 42, 0.9)";
    }
});