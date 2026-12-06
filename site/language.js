const button = document.querySelector("#site-language");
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
  button.textContent = translate("English", "中文");
  button.lang = translate("en", "zh-CN");
  button.setAttribute("aria-label", translate("Switch to English", "切换到中文"));
  for (const link of deviceLinks) {
    const target = new URL(link.href);
    target.searchParams.set("lang", language);
    link.href = target;
  }
}

button.addEventListener("click", () => {
  language = translate("en", "zh");
  try { localStorage.setItem(preferenceKey, language); } catch {}
  // Use the current URL so switching languages preserves the active section anchor.
  const current = new URL(location.href);
  current.searchParams.set("lang", language);
  history.replaceState(history.state, "", current);
  applyLanguage();
});

applyLanguage();
button.hidden = false;
