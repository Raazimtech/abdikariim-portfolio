(() => {
  const toggle = document.getElementById("langToggle");
  let language = "en";
  const applyLanguage = () => {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-so]").forEach((node) => {
      node.innerHTML = node.dataset[language];
    });
    toggle.textContent = language === "en" ? "SO" : "EN";
    toggle.setAttribute("aria-label", language === "en" ? "U beddel Ingiriisi" : "Switch to English");
  };
  toggle.addEventListener("click", () => {
    language = language === "en" ? "so" : "en";
    applyLanguage();
  });
  const revealTargets = document.querySelectorAll(".section-label,.about-content,.project,.approach-grid,.contact-inner");
  revealTargets.forEach((node) => node.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((node) => observer.observe(node));
  } else {
    revealTargets.forEach((node) => node.classList.add("visible"));
  }
})();