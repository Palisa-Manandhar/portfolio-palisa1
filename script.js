// MENU TOGGLE
const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const expanded = navLinks.classList.contains("open");
    menuButton.setAttribute("aria-expanded", expanded);
    menuButton.textContent = expanded ? "✕" : "☰";
});

// FORM VALIDATION
const form = document.getElementById("contact-form");
const messageDiv = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        messageDiv.textContent = "Please fill all required fields.";
        messageDiv.style.color = "red";
    } else {
        messageDiv.textContent = "Thank you! Your message has been sent.";
        messageDiv.style.color = "green";
        form.reset();
    }
});
