const yearSpan = document.getElementById("year");
const themeToggle = document.getElementById("themeToggle");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (themeToggle) {
  const setLabel = () => {
    themeToggle.textContent = document.body.classList.contains("glow-on")
      ? "Glow off"
      : "Glow on";
  };

  setLabel();
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("glow-on");
    setLabel();
  });
}
