// Shared minimal academic site controller: theme, EN/ZH persistence, inline [Abs]/[Bib] toggles

(function () {
  const savedTheme = localStorage.getItem("sy_theme") || "light";
  const savedLang = localStorage.getItem("sy_lang") || "en";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.documentElement.setAttribute("data-lang", savedLang);

  function syncButtons() {
    const themeBtn = document.getElementById("themeBtn");
    const langBtn = document.getElementById("langBtn");
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const lang = document.documentElement.getAttribute("data-lang");
    if (themeBtn) themeBtn.textContent = isDark ? "Light" : "Dark";
    if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中文";
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncButtons();

    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("sy_theme", next);
        syncButtons();
        window.dispatchEvent(new Event("sy-theme-change"));
      });
    }

    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-lang");
        const next = cur === "zh" ? "en" : "zh";
        document.documentElement.setAttribute("data-lang", next);
        localStorage.setItem("sy_lang", next);
        syncButtons();
      });
    }

    const emailBtn = document.getElementById("copyEmail");
    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("shyang_thu@163.com");
        const origHtml = emailBtn.innerHTML;
        emailBtn.textContent = "shyang_thu@163.com (copied)";
        setTimeout(() => { emailBtn.innerHTML = origHtml; }, 1800);
      });
    }
  });

  window.toggleDrawer = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("open");
  };
})();
