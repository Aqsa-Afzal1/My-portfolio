const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});
