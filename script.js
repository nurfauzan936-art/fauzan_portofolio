
const languageToggle = document.getElementById("language-toggle");
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const contactForm = document.getElementById("contact-form");

let currentLanguage = "id";

languageToggle.addEventListener("click", function () {
    currentLanguage = currentLanguage === "id" ? "en" : "id";
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-id][data-en]").forEach(element => {
        if (element.classList.contains("multiple-text")) return;
        element.textContent = element.dataset[currentLanguage];
    });

    document.querySelectorAll("[data-id-placeholder][data-en-placeholder]")
        .forEach(element => {
            element.placeholder = currentLanguage === "id"
                ? element.dataset.idPlaceholder
                : element.dataset.enPlaceholder;
        });

    languageToggle.textContent =
        currentLanguage === "id" ? "ID | EN" : "EN | ID";
});

menuIcon.addEventListener("click", function () {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
});

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        menuIcon.classList.remove("bx-x");
        navbar.classList.remove("active");
    });
});

window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section");
    const header = document.querySelector(".header");
    let currentSection = "";

    header.classList.toggle("sticky", window.scrollY > 100);

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 180) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert(
        currentLanguage === "id"
            ? "Formulir ini belum terhubung ke layanan pengiriman pesan. Pesan belum terkirim."
            : "This form is not connected to a messaging service. Your message has not been sent."
    );
});
