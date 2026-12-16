/* Alternância de tema com persistência local. O padrão é claro/corporativo. */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".theme-toggle");
  const root = document.documentElement;

  if (!toggle) return;

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
  } catch (error) {
    // O site continua funcional mesmo se o navegador bloquear localStorage.
  }

  const applyTheme = (theme) => {
    const normalizedTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", normalizedTheme);
    toggle.setAttribute(
      "aria-label",
      normalizedTheme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
    );
    toggle.setAttribute(
      "title",
      normalizedTheme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
    );
  };

  applyTheme(savedTheme);

  toggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      // A preferência vale durante a sessão atual.
    }
  });
});
