// ClickStore pitch deck: one slide at a time, keyboard, buttons and swipe, direction-aware for RTL/LTR.
import { initLang } from "../cs-lang.js";

const COPY = {
  he: {
    title: "ClickStore: מצגת היכרות | Safir Labs",
    backLink: "לעמוד המוצר",
    prev: "הקודם",
    next: "הבא",
    hint: "חצים במקלדת או החלקה במסך",
    status: (i, n, title) => `שקף ${i} מתוך ${n}: ${title}`,
    mailSubject: "ClickStore: בקשה להדגמה",
  },
  ar: {
    title: "ClickStore: عرض تعريفي | Safir Labs",
    backLink: "إلى صفحة المنتج",
    prev: "السابق",
    next: "التالي",
    hint: "الأسهم في لوحة المفاتيح أو السحب على الشاشة",
    status: (i, n, title) => `شريحة ${i} من ${n}: ${title}`,
    mailSubject: "ClickStore: طلب عرض تجريبي",
  },
  en: {
    title: "ClickStore: intro deck | Safir Labs",
    backLink: "Product page",
    prev: "Previous",
    next: "Next",
    hint: "Arrow keys or swipe",
    status: (i, n, title) => `Slide ${i} of ${n}: ${title}`,
    mailSubject: "ClickStore demo request",
  },
};

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const counter = document.getElementById("slide-counter");
const statusEl = document.getElementById("slide-status");
const stage = document.getElementById("pitch-stage");

let lang = "he";
let dict = COPY.he;
let index = Math.max(0, (Number(/^#slide-(\d+)$/.exec(window.location.hash)?.[1]) || 1) - 1);
let announce = false;

const slides = () => Array.from(document.querySelectorAll(`[data-lang-block="${lang}"] .pitch-slide`));

function render() {
  const list = slides();
  if (!list.length) return;
  index = Math.min(Math.max(index, 0), list.length - 1);
  list.forEach((el, i) => {
    el.hidden = i !== index;
  });
  // aria-disabled (not disabled) so a focused button keeps focus on the first/last slide.
  prevBtn.setAttribute("aria-disabled", String(index === 0));
  nextBtn.setAttribute("aria-disabled", String(index === list.length - 1));
  counter.textContent = `${index + 1} / ${list.length}`;
  if (announce) {
    const heading = list[index].querySelector("h1, h2");
    statusEl.textContent = dict.status(index + 1, list.length, heading ? heading.textContent : "");
  }
  const url = new URL(window.location.href);
  url.hash = index === 0 ? "" : `slide-${index + 1}`;
  history.replaceState(null, "", url.pathname + url.search + url.hash);
}

function go(delta) {
  const next = index + delta;
  if (next < 0 || next >= slides().length) return;
  index = next;
  announce = true;
  render();
}

prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));

document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  // Let buttons, links and fields handle Space/Enter themselves (no double step).
  const tag = document.activeElement?.tagName;
  const interactive = tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "TEXTAREA";
  const rtl = document.documentElement.dir === "rtl";
  const forward = rtl ? "ArrowLeft" : "ArrowRight";
  const back = rtl ? "ArrowRight" : "ArrowLeft";
  if (e.key === " " && !interactive) {
    e.preventDefault();
    go(e.shiftKey ? -1 : 1);
  } else if (e.key === forward || e.key === "PageDown") {
    e.preventDefault();
    go(1);
  } else if (e.key === back || e.key === "PageUp") {
    e.preventDefault();
    go(-1);
  } else if (e.key === "Home") {
    e.preventDefault();
    go(-index);
  } else if (e.key === "End") {
    e.preventDefault();
    go(slides().length - 1 - index);
  }
});

let startX = 0;
let startY = 0;
stage.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  },
  { passive: true }
);
stage.addEventListener(
  "touchend",
  (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    // Swipe toward the reading direction's end moves forward: left in LTR, right in RTL.
    const rtl = document.documentElement.dir === "rtl";
    go((rtl ? dx > 0 : dx < 0) ? 1 : -1);
  },
  { passive: true }
);

initLang({
  copy: COPY,
  onChange: (active, d) => {
    lang = active;
    dict = d;
    render();
  },
});
