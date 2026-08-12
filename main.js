/* ============================================
   KenelysDR — main.js
   Two JavaScript functions used across the site
   ============================================ */

/* ---------------------------------------------
   FUNCTION 1: Contact form validation
   Runs only on contact.html (checks the form exists first).
   Validates name, email format, and message before "sending",
   then shows a success message to the user.
--------------------------------------------- */
function initContactForm() {
  const form = document.querySelector(".form-card form");
  if (!form) return; // not on the contact page, do nothing

  // Create a feedback message element (hidden by default)
  const feedback = document.createElement("p");
  feedback.className = "form-feedback";
  form.appendChild(feedback);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || message === "") {
      feedback.textContent = "Please fill out your name, email, and message before sending.";
      feedback.style.color = "#E8734A"; // coral (error)
      return;
    }

    if (!emailPattern.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.style.color = "#E8734A";
      return;
    }

    // All fields valid
    feedback.textContent = "Thanks, " + name + "! Your message has been received. We'll get back to you soon.";
    feedback.style.color = "#0B4F4A"; // teal-deep (success)
    form.reset();
  });
}

/* ---------------------------------------------
   FUNCTION 2: Sticky nav shrink-on-scroll
   Runs on every page. Adds a "scrolled" class to the nav
   once the user scrolls past 40px, so it becomes more
   compact and gets a shadow (styled in styles.css).
--------------------------------------------- */
function initNavScrollEffect() {
  const nav = document.querySelector("nav");
  if (!nav) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 40) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });
}

/* Run both functions once the page loads */
document.addEventListener("DOMContentLoaded", function () {
  initContactForm();
  initNavScrollEffect();
});
