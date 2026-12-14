/* =========================================================
   script.js — Gauri Sharma Portfolio
   Plain JavaScript only (no libraries).
   ========================================================= */

// Wait until the HTML page has fully loaded before running our code
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Mobile menu (hamburger) ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close the mobile menu when a link is clicked
  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", false);
    });
  });

  /* ---------- 2. Header shadow, active link and back-to-top ---------- */
  const header = document.querySelector(".header");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section");
  const allLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    const scrollY = window.scrollY;

    // Add shadow to header after scrolling a little
    header.classList.toggle("scrolled", scrollY > 20);

    // Show back-to-top button after scrolling down
    backToTop.classList.toggle("show", scrollY > 400);

    // Highlight the menu link of the section currently on screen
    let currentId = "home";
    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop - 120) {
        currentId = section.id;
      }
    });

    allLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", onScroll);
  onScroll(); // run once on page load

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 3. Fade-in effect when sections come into view ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate only once
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    // Older browsers: just show everything
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  /* ---------- 4. Contact form (connected to Google Apps Script) ---------- */
  // The form is sent to Google Apps Script with the HTTP POST method.
  // Apps Script saves the message in Google Sheets and emails me.
  // The success message comes from the backend itself, not from this file.
  const form = document.getElementById("contactForm");
  const statusText = document.getElementById("formStatus");
  const sendBtn = document.getElementById("sendBtn");

  form.addEventListener("submit", function (event) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    // Remove old red borders and messages
    [nameInput, emailInput, messageInput].forEach(function (input) {
      input.classList.remove("input-error");
    });
    statusText.textContent = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // If anything is wrong, stop the form from being sent
    if (name === "") {
      event.preventDefault();
      return showError(nameInput, "Please enter your name.");
    }
    if (!emailPattern.test(email)) {
      event.preventDefault();
      return showError(emailInput, "Please enter a valid email address.");
    }
    if (message === "") {
      event.preventDefault();
      return showError(messageInput, "Please enter a message.");
    }
    if (form.action.indexOf("script.google.com") === -1) {
      event.preventDefault();
      statusText.className = "form-status error";
      statusText.textContent = "Contact form is not connected yet (Web App URL missing).";
      return;
    }

    // All inputs are valid: let the browser send the form normally.
    // Google Apps Script will reply with its own confirmation page.
    nameInput.value = name;
    emailInput.value = email;
    messageInput.value = message;
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
  });

  // If the visitor comes back with the browser Back button, re-enable the button
  window.addEventListener("pageshow", function () {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send Message";
  });

  function showError(input, text) {
    input.classList.add("input-error");
    input.focus();
    statusText.className = "form-status error";
    statusText.textContent = text;
  }

  /* ---------- 5. Current year in the footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
