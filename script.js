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
