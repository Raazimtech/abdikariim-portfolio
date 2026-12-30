(() => {
  const languageButton = document.getElementById("langToggle");
  const menuButton = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  let language = "en";

  const applyLanguage = (nextLanguage) => {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-so]").forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
    if (languageButton) {
      languageButton.textContent = language === "en" ? "SO" : "EN";
      languageButton.setAttribute(
        "aria-label",
        language === "en" ? "Switch language to Somali" : "Switch language to English"
      );
    }
  };

  languageButton?.addEventListener("click", () => {
    applyLanguage(language === "en" ? "so" : "en");
  });

  const closeMenu = () => {
    if (!menuButton || !mobileNav) return;
    mobileNav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  };

  if (menuButton && mobileNav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
      menuButton.textContent = open ? "Menu" : "Close";
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 640) closeMenu();
    });
  }
})();