
// highlight nav
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

// nav
const nav = document.querySelector(".navigation-bar");
const navInner = document.querySelector(".nav-inner");
const menu = document.querySelector(".nav-links");

// menu button
const menuButton = document.createElement("button");
menuButton.textContent = "☰ Menu";
menuButton.className = "menu-button";
menuButton.setAttribute("aria-label", "Toggle navigation menu");
menuButton.setAttribute("aria-expanded", "false");

// button nav
navInner.insertBefore(menuButton, menu);

// toggle
menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("menu-open");

  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
});

// close menu
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("menu-open");
    menuButton.textContent = "☰ Menu";
    menuButton.setAttribute("aria-expanded", "false");
  });
});

