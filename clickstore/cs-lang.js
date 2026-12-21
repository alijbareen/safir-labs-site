// Shared language handling for the ClickStore pages (he default, ar, en).
// No inline scripts, no third-party code: works under a strict CSP (script-src 'self').
//
// Markup contract:
//   [data-i18n="key"]            -> textContent from the page dictionary
//   [data-i18n-attr="attr:key"]  -> attribute from the dictionary (comma separated pairs)
//   [data-lang-block="he|ar|en"] -> whole blocks of long content; only the active one is shown
//   a[data-keep-lang]            -> internal links that carry ?lang= so the choice survives navigation
//   a[data-mail-subject]         -> mailto link whose subject follows the language (dictionary key)
//   .lang-btn[data-lang]         -> language switcher buttons (aria-pressed)

export const LANGS = { he: "rtl", ar: "rtl", en: "ltr" };
const isLang = (x) => typeof x === "string" && Object.hasOwn(LANGS, x);
const STORE_KEY = "cs-lang";

function saved() {
  try {
    return localStorage.getItem(STORE_KEY);
  } catch {
    return null;
  }
}

function save(lang) {
  try {
    localStorage.setItem(STORE_KEY, lang);
  } catch {
    /* private mode: the URL still carries the choice */
  }
}

export function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  const fromStore = saved();
  if (isLang(fromStore)) return fromStore;
  return "he";
}

function withLang(href, lang) {
  const url = new URL(href, window.location.href);
  if (url.origin !== window.location.origin) return href;
  if (lang === "he") url.searchParams.delete("lang");
  else url.searchParams.set("lang", lang);
  return url.pathname + url.search + url.hash;
}

/**
 * @param {{ copy: Record<string, Record<string, string>>, onChange?: (lang: string, dict: Record<string, string>) => void }} opts
 */
export function initLang({ copy, onChange }) {
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll(".lang-btn[data-lang]"));

  function apply(lang, { push } = { push: false }) {
    const active = isLang(lang) && Object.hasOwn(copy, lang) ? lang : "he";
    const dict = copy[active];
    root.lang = active;
    root.dir = LANGS[active];
    if (dict.title) document.title = dict.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && dict.metaDescription) meta.setAttribute("content", dict.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = dict[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.getAttribute("data-i18n-attr")
        .split(",")
        .forEach((pair) => {
          const [attr, key] = pair.split(":").map((s) => s.trim());
          if (attr && typeof dict[key] === "string") el.setAttribute(attr, dict[key]);
        });
    });

    document.querySelectorAll("[data-lang-block]").forEach((el) => {
      el.hidden = el.getAttribute("data-lang-block") !== active;
    });

    document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
      const base = a.getAttribute("data-base-href") || a.getAttribute("href");
      a.setAttribute("data-base-href", base);
      a.setAttribute("href", withLang(base, active));
    });

    document.querySelectorAll("a[data-mail-subject]").forEach((a) => {
      const subject = dict[a.getAttribute("data-mail-subject")] || "ClickStore";
      a.href = "mailto:hello@safirlabs.com?subject=" + encodeURIComponent(subject);
    });

    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === active));
    });

    if (push) {
      save(active);
      const url = new URL(window.location.href);
      if (active === "he") url.searchParams.delete("lang");
      else url.searchParams.set("lang", active);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }

    if (onChange) onChange(active, dict);
    root.classList.remove("cs-pending");
    return active;
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => apply(btn.getAttribute("data-lang"), { push: true }));
  });

  return apply(initialLang());
}
