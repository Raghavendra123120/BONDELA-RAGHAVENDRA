
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

// Mobile menu
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// Typing Animation

const roles = [
    "Software Developer",
    "AI/ML Enthusiast",
    "Web Developer",
    "Chess Candidate Master"
];

const typingText = document.getElementById("typing");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    typingText.textContent = deleting
        ? currentRole.substring(0, charIndex--)
        : currentRole.substring(0, charIndex++);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex > currentRole.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex < 0) {
        deleting = false;
        charIndex = 0;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    observer.observe(element);
});

// Back To Top Button

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Skills Progress Animation

const skillsSection = document.getElementById("skills");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll(".skill-progress").forEach(skill => {
                skill.classList.add("animate");
            });

            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

skillObserver.observe(skillsSection);
