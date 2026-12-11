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

  /* ---------- 4. Contact form (DEMONSTRATION ONLY) ---------- */
  // IMPORTANT: This form does NOT send or save any data.
  // It only checks the inputs in the browser. A backend and
  // database must be connected later to actually receive messages.
  const form = document.getElementById("contactForm");
  const statusText = document.getElementById("formStatus");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    // Remove old red borders
    [nameInput, emailInput, messageInput].forEach(function (input) {
      input.classList.remove("input-error");
    });

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Simple email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
      showError(nameInput, "Please enter your name.");
      return;
    }
    if (!emailPattern.test(email)) {
      showError(emailInput, "Please enter a valid email address.");
      return;
    }
    if (message === "") {
      showError(messageInput, "Please enter a message.");
      return;
    }

    // All inputs are valid — but nothing is sent (demo mode)
    statusText.className = "form-status success";
    statusText.textContent =
      "Thank you, " + name + "! This is a demo form, so your message was NOT sent or stored. " +
      "It will work after database connectivity is added.";
    form.reset();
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
