const languageSwitch = document.querySelector("#site-language");
const languageButtons = [...languageSwitch.querySelectorAll("button[data-lang]")];
const preferenceKey = "valet-site-language";
const url = new URL(location.href);
const deviceLinks = [...document.querySelectorAll("[data-device-link]")];
const translations = [...document.querySelectorAll("[data-en]")].map((element) => ({
  zh: element.textContent,
  en: element.dataset.en,
  apply: (value) => { element.textContent = value; },
}));
for (const attribute of ["aria-label", "content"]) {
  for (const element of document.querySelectorAll(`[data-en-${attribute}]`)) {
    translations.push({
      zh: element.getAttribute(attribute),
      en: element.getAttribute(`data-en-${attribute}`),
      apply: (value) => element.setAttribute(attribute, value),
    });
  }
}

let savedLanguage;
try { savedLanguage = localStorage.getItem(preferenceKey); } catch {}
const browserLanguage = navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
let language = [url.searchParams.get("lang"), savedLanguage, browserLanguage]
  .find((value) => value === "zh" || value === "en");

function translate(zh, en) {
  return language === "en" ? en : zh;
}

function applyLanguage() {
  document.documentElement.lang = translate("zh-CN", "en");
  for (const translation of translations) translation.apply(translation[language]);
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
  for (const link of deviceLinks) {
    const target = new URL(link.href);
    target.searchParams.set("lang", language);
    link.href = target;
  }
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    language = button.dataset.lang;
    try { localStorage.setItem(preferenceKey, language); } catch {}
    const current = new URL(location.href);
    current.searchParams.set("lang", language);
    history.replaceState(history.state, "", current);
    applyLanguage();
  });
}

applyLanguage();
languageSwitch.hidden = false;
