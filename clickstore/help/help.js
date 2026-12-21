// ClickStore help center: small UI strings + client-side search over the active language.
// Article text lives in the HTML (one block per language), so it works without JavaScript.
import { initLang } from "../cs-lang.js";

const COPY = {
  he: {
    title: "ClickStore: מרכז עזרה | Safir Labs",
    metaDescription:
      "מדריכים קצרים ל-ClickStore: חיבור וואטסאפ, מה הבוט עונה, לוח הלידים, תורים ורשימת המתנה, מצב שבת ופרטיות הלקוחות.",
    skip: "דילוג לתוכן",
    backToCs: "ClickStore",
    crumbHelp: "מרכז עזרה",
    crumbLabel: "מיקום בדף",
    footerLabel: "קישורים",
    pageTitle: "מרכז העזרה של ClickStore",
    pageSub: "מדריכים קצרים על מה שקיים היום במערכת, ומה עוד בדרך.",
    searchLabel: "חיפוש במרכז העזרה",
    searchPlaceholder: "למשל: שבת, רשימת המתנה, הסר",
    count: (n) => (n === 1 ? "נמצא מדריך אחד" : `נמצאו ${n} מדריכים`),
    empty: "לא מצאנו מדריך שמתאים לחיפוש. נסו מילה אחרת או כתבו לנו ל-hello@safirlabs.com.",
    navHome: "דף הבית",
    navPrivacy: "פרטיות",
    navTerms: "תנאים",
  },
  ar: {
    title: "ClickStore: مركز المساعدة | Safir Labs",
    metaDescription:
      "أدلة قصيرة لـ ClickStore: ربط واتساب، بماذا يرد البوت، لوحة الزبائن، المواعيد وقائمة الانتظار، وضع السبت وخصوصية الزبائن.",
    skip: "انتقل إلى المحتوى",
    backToCs: "ClickStore",
    crumbHelp: "مركز المساعدة",
    crumbLabel: "مكانك في الموقع",
    footerLabel: "روابط",
    pageTitle: "مركز مساعدة ClickStore",
    pageSub: "أدلة قصيرة عمّا هو موجود اليوم في النظام، وما هو في الطريق.",
    searchLabel: "ابحث في مركز المساعدة",
    searchPlaceholder: "مثلاً: السبت، قائمة الانتظار، إلغاء",
    count: (n) => (n === 1 ? "وجدنا دليلاً واحداً" : n === 2 ? "وجدنا دليلين" : n <= 10 ? `وجدنا ${n} أدلة` : `وجدنا ${n} دليلاً`),
    empty: "لم نجد دليلاً مناسباً. جرّب كلمة أخرى أو اكتب لنا على hello@safirlabs.com.",
    navHome: "الرئيسية",
    navPrivacy: "الخصوصية",
    navTerms: "الشروط",
  },
  en: {
    title: "ClickStore: Help center | Safir Labs",
    metaDescription:
      "Short ClickStore guides: connecting WhatsApp, what the bot answers, the lead board, bookings and waitlist, Shabbat mode and customer privacy.",
    skip: "Skip to content",
    backToCs: "ClickStore",
    crumbHelp: "Help center",
    crumbLabel: "Breadcrumb",
    footerLabel: "Links",
    pageTitle: "ClickStore help center",
    pageSub: "Short guides on what the system does today, and what is on the way.",
    searchLabel: "Search the help center",
    searchPlaceholder: "For example: Shabbat, waitlist, STOP",
    count: (n) => (n === 1 ? "1 guide found" : `${n} guides found`),
    empty: "No guide matches your search. Try another word or email hello@safirlabs.com.",
    navHome: "Home",
    navPrivacy: "Privacy",
    navTerms: "Terms",
  },
};

const input = document.getElementById("help-search");
const countEl = document.getElementById("help-search-count");
const emptyEl = document.getElementById("help-empty");
let lang = "he";

// Case-, niqqud- and harakat-insensitive matching; unify Arabic alef/yeh/teh-marbuta forms.
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0591-\u05C7\u064B-\u065F\u0670\u0640\u0300-\u036f]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

const index = new Map();
function textOf(article) {
  if (!index.has(article)) index.set(article, normalize(article.textContent));
  return index.get(article);
}

function filter() {
  const block = document.querySelector(`[data-lang-block="${lang}"]`);
  if (!block) return;
  const query = normalize(input.value);
  const terms = query ? query.split(" ") : [];
  const articles = Array.from(block.querySelectorAll(".help-article"));
  let visible = 0;
  articles.forEach((article) => {
    const hay = textOf(article);
    const match = terms.every((t) => hay.includes(t));
    article.hidden = !match;
    if (match) visible++;
  });
  const toc = block.querySelector(".help-toc");
  if (toc) toc.hidden = terms.length > 0;
  const dict = COPY[lang];
  countEl.textContent = terms.length && visible > 0 ? dict.count(visible) : "";
  emptyEl.textContent = dict.empty;
  emptyEl.hidden = visible > 0;
}

input.addEventListener("input", filter);
input.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && input.value) {
    input.value = "";
    filter();
  }
});

initLang({
  copy: COPY,
  onChange: (active) => {
    lang = active;
    filter();
  },
});

// Opening a deep link such as #he-shabbat in another language: jump to the same topic.
const hash = window.location.hash.slice(1);
const m = /^(he|ar|en)-(.+)$/.exec(hash);
if (m && m[1] !== lang) {
  const target = document.getElementById(`${lang}-${m[2]}`);
  if (target) target.scrollIntoView();
}
