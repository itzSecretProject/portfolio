import { startBackground } from "./background.js";
import { detectLang, applyLang } from "./i18n.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

applyLang(detectLang());

const birth = new Date(2011, 6, 17);
const now = new Date();
const hadBirthday = now.getMonth() > birth.getMonth()
  || (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
document.getElementById("age").textContent = now.getFullYear() - birth.getFullYear() - (hadBirthday ? 0 : 1);
document.getElementById("year").textContent = now.getFullYear();

const revealer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("in");
    revealer.unobserve(entry.target);
  }
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

/* nav: the white pill follows the section crossing the middle of the screen */
const pill = document.querySelector(".nav-pill");
const navLinks = new Map([...pill.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));

function setActive(link) {
  for (const a of navLinks.values()) a.classList.toggle("active", a === link);
  pill.classList.toggle("has-active", Boolean(link));
  if (link) {
    pill.style.setProperty("--x", `${link.offsetLeft}px`);
    pill.style.setProperty("--w", `${link.offsetWidth}px`);
  }
}

const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) setActive(navLinks.get(entry.target.id) ?? null);
  }
}, { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll("main > section[id]").forEach((section) => spy.observe(section));
addEventListener("resize", () => setActive(pill.querySelector("a.active")));

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menu.inert = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}
menu.inert = true;
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* background: start after the first paint so it never delays the page */
const canvas = document.getElementById("bg-canvas");
const begin = () => startBackground(canvas, { animate: !reduced });
if ("requestIdleCallback" in window) requestIdleCallback(begin, { timeout: 600 });
else setTimeout(begin, 200);
