// KTM Website Welcome Message

window.addEventListener("load", function () {
    console.log("Welcome to KTM Bike Showcase!");
});

// Explore Bikes Button
document.querySelector(".btn").addEventListener("click", function () {
    console.log("Exploring KTM Bikes!");
});
// Back to Top Button
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// Contact Form Submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been submitted successfully.");

    this.reset();
});
// Scroll Reveal Animation
const sections = document.querySelectorAll("section");

const revealOptions = {
    threshold: 0.15
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

sections.forEach(function(section) {
    section.classList.add("reveal");
    revealObserver.observe(section);
});