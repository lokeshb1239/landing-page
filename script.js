// Smooth Scroll for Get Started Button
document.querySelector(".btn").addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector("#about");
    target.scrollIntoView({ behavior: "smooth" });
});

// Smooth Scroll for nav links
document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: "smooth" });
    });
});
