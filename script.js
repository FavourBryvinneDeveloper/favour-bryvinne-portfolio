
// Highlight the navigation link for the section currently being viewed.

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});

// Display a message when a visitor clicks a project link.

const projectLinks = document.querySelectorAll(".project-card a");

projectLinks.forEach((link) => {
    link.addEventListener("click", () => {
        console.log("A visitor is viewing a portfolio project.");
    });
});

console.log("Favour Bryvinne's portfolio is ready!");
