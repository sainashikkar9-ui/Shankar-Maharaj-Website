// Language Toggle
const toggleBtn = document.getElementById("langToggle");
const elements = document.querySelectorAll("[data-en]");
let currentLang = "en";

toggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "mr" : "en";

    elements.forEach(el => {
        el.innerText = el.getAttribute(`data-${currentLang}`);
    });

    document.querySelector(".lang-en").classList.toggle("hidden");
    document.querySelector(".lang-mr").classList.toggle("hidden");
});

// Smooth Scroll
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});