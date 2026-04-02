function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

window.addEventListener("scroll", function() {
    document.getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 50);
});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});