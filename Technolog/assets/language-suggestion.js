(() => {
  const menu = document.querySelector(".language-switch");
  if (!menu) return;

  const current = document.documentElement.lang;
  const links = new Map([...menu.querySelectorAll("a[hreflang]")].map(link => [link.hreflang, link]));
  const key = "technolog.language";
  const messages = {
    pl: ["Ta strona jest dostępna po polsku.", "Przejdź na polski", "Zachowaj obecny język"],
    en: ["This page is available in English.", "Switch to English", "Keep current language"],
    de: ["Diese Seite ist auf Deutsch verfügbar.", "Auf Deutsch wechseln", "Sprache beibehalten"],
    fr: ["Cette page est disponible en français.", "Passer au français", "Garder la langue actuelle"],
    es: ["Esta página está disponible en español.", "Cambiar a español", "Mantener el idioma actual"],
    bg: ["Тази страница е достъпна на български.", "На български", "Запази текущия език"],
    ru: ["Эта страница доступна на русском языке.", "Перейти на русский", "Оставить текущий язык"],
    tr: ["Bu sayfa Türkçe olarak da mevcut.", "Türkçeye geç", "Mevcut dili koru"]
  };

  function preferredLanguage() {
    const available = lang => lang === current || links.has(lang);
    try {
      const saved = localStorage.getItem(key);
      if (available(saved)) return saved;
    } catch { /* Storage may be disabled. */ }

    const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
    return languages.map(tag => tag?.toLowerCase().split("-")[0]).find(available);
  }

  function remember(lang) {
    try {
      localStorage.setItem(key, lang);
    } catch { /* The links also work without storage. */ }
  }

  function choose(event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    remember(event.currentTarget.hreflang);
  }

  links.forEach(link => link.addEventListener("click", choose));
  const bar = document.createElement("div");
  bar.className = "language-suggestion";
  bar.setAttribute("data-nosnippet", "");
  const row = document.createElement("div");
  row.className = "shell language-suggestion-row";
  const message = document.createElement("p");
  const change = document.createElement("a");
  change.className = "button";
  change.addEventListener("click", choose);
  const stay = document.createElement("button");
  stay.type = "button";
  stay.addEventListener("click", () => {
    remember(current);
    bar.remove();
    menu.querySelector("summary").focus({ preventScroll: true });
  });
  row.append(message, change, stay);
  bar.append(row);

  // Keep campaign parameters and the length/count shared by the weight calculator.
  function syncLinks() {
    for (const link of links.values()) {
      link.search = location.search;
      link.hash = location.hash.startsWith("#m=") ? location.hash : "";
    }
    if (change.hreflang) change.href = links.get(change.hreflang).href;
  }

  function suggest() {
    const lang = preferredLanguage();
    const target = links.get(lang);
    if (!target || !messages[lang]) {
      bar.remove();
      return;
    }
    bar.lang = change.hreflang = lang;
    [message.textContent, change.textContent, stay.textContent] = messages[lang];
    change.href = target.href;
    menu.closest(".site-header").after(bar);
  }

  syncLinks();
  suggest();
  window.addEventListener("hashchange", syncLinks);
  window.addEventListener("pageshow", event => {
    if (event.persisted) suggest();
  });
})();
