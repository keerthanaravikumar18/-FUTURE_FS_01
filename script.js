
// =====================================
// 1. DARK / LIGHT THEME TOGGLE
// =====================================

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark" 
    );
});


// =====================================
// 2. MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// =====================================
// 3. TYPING ANIMATION
// =====================================

const typingText = document.getElementById("typing-text");

const words = [
    "Aspiring Developer",
    "IT Student",
    "Web Development Enthusiast",
    "Tech Learner"
];

let wordIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentWord.substring(
        0,
        characterIndex
    );

    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && characterIndex === currentWord.length) {
        isDeleting = true;
        delay = 1200;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
    }

    setTimeout(typeEffect, delay);
}

typeEffect();


// =====================================
// 4. BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =====================================
// 5. CONTACT FORM - TEMPORARY STATUS
// =====================================


// =====================================
// 5. CONTACT FORM - WEB3FORMS EMAIL
// =====================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "Sending your message...";

        try {
            const formData = new FormData(contactForm);

            formData.append(
                "access_key",
                "d9ac27fe-2d0c-4718-979d-ca315ce3e791"
            );

            formData.append("from_name", "Portfolio Contact Form");

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData
                }
            );

            const result = await response.json();

            if (result.success) {
                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                contactForm.reset();
            } else {
                throw new Error(result.message);
            }

        } catch (error) {
            formStatus.textContent =
                "Message could not be sent. Please try again.";

            console.error(error);

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}
