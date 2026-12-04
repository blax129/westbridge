(function () {
  "use strict";

  const currentUrl = new URL(window.location.href);
  const currentLanguage = (currentUrl.searchParams.get("lang") ||
    window.localStorage.getItem("site-language") ||
    window.sessionStorage.getItem("latestApplicationLanguage") ||
    document.documentElement.lang || "en").toLowerCase().split("-")[0] === "es" ? "es" : "en";

  const host = document.querySelector(".pp-header__inner, .site-header .header-inner, .site-header") || document.body;
  const control = document.createElement("div");
  control.className = "static-language-switcher";
  control.setAttribute("role", "group");
  control.setAttribute("aria-label", currentLanguage === "es" ? "Idioma" : "Language");
  control.innerHTML = `
    <span class="static-language-label">${currentLanguage === "es" ? "Idioma" : "Language"}</span>
    <button type="button" data-static-language="en" aria-pressed="${currentLanguage === "en"}">English</button>
    <button type="button" data-static-language="es" aria-pressed="${currentLanguage === "es"}">Español</button>
  `;
  host.appendChild(control);

  control.querySelectorAll("[data-static-language]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.staticLanguage;
      window.localStorage.setItem("site-language", language);
      window.sessionStorage.setItem("latestApplicationLanguage", language);
      currentUrl.searchParams.set("lang", language);
      window.location.href = currentUrl.toString();
    });
  });
})();
