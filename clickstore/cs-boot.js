// Runs before first paint (classic script, CSP-safe): set lang/dir early so Arabic and
// English visitors don't see the Hebrew RTL layout flip. cs-lang.js finishes the job.
(function () {
  var dirs = { he: "rtl", ar: "rtl", en: "ltr" };
  var lang = null;
  try {
    lang = new URLSearchParams(window.location.search).get("lang");
    if (!Object.prototype.hasOwnProperty.call(dirs, lang)) lang = localStorage.getItem("cs-lang");
  } catch (e) {
    lang = null;
  }
  if (!lang || !Object.prototype.hasOwnProperty.call(dirs, lang) || lang === "he") return;
  var root = document.documentElement;
  root.lang = lang;
  root.dir = dirs[lang];
  root.classList.add("cs-pending");
  // Fail-safe: never keep the page hidden if the module script fails to load.
  setTimeout(function () {
    root.classList.remove("cs-pending");
  }, 1500);
})();
