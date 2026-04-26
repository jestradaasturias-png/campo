const year = new Date().getFullYear();
const footerText = document.querySelector(".footer p");

if (footerText) {
  footerText.innerHTML = footerText.innerHTML.replace("2026", year);
}
