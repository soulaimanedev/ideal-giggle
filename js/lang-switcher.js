document.addEventListener("DOMContentLoaded", () => {
  const langLinks = document.querySelectorAll(".dropdown-item[data-lang]");
  const defaultLang = localStorage.getItem("lang") || "ar";

  // Load language on page load
  loadLanguage(defaultLang);

  // Highlight active language in dropdown (optional)
  langLinks.forEach(link => {
    if (link.dataset.lang === defaultLang) {
      link.classList.add("active");
    }
  });

  langLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const lang = link.dataset.lang;
      localStorage.setItem("lang", lang);
      loadLanguage(lang);

      // Optional: update dropdown button label
      document.getElementById("langDropdown").textContent = link.textContent;

      // Optional: mark active link
      langLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});

async function loadLanguage(lang) {
  try {
    const res = await fetch(`lang/${lang}.json`);
    const translations = await res.json();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const keys = key.split(".");
      let value = translations;

      for (const k of keys) {
        if (value[k] !== undefined) {
          value = value[k];
        } else {
          value = null;
          break;
        }
      }

      if (value !== null) el.textContent = value;
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  } catch (err) {
    console.error("Error loading language file:", err);
  }
}
