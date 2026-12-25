const root = document.documentElement;
const button = document.createElement("button");

function setTheme(theme) {
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem("theme", theme);
}

button.onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");
document.body.prepend(button);
setTheme(localStorage.getItem("theme") || "light");