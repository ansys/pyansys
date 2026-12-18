document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a.nav-external").forEach((link) => {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
});
