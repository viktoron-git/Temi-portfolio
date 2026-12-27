// Mobile menu: open and close
const button = document.querySelector("#menu-btn");
const menu = document.querySelector("#menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open);
  button.textContent = open ? "Close" : "Menu";
}

button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));

// Close the menu after a link is chosen
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Highlight the menu link for the section on screen
const links = menu.querySelectorAll("a");
const observer = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
    links.forEach((link) => link.classList.toggle("active", link.hash === "#" + entry.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("section, footer").forEach((section) => observer.observe(section));
