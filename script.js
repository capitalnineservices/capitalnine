const header = document.querySelector("[data-header]");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const year = document.querySelector("#year");
const form = document.querySelector("#enquiry");

const setNav = (open) => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-open", open);
};

toggle.addEventListener("click", () => {
  setNav(!nav.classList.contains("is-open"));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNav(false));
});

const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if (year) {
  year.textContent = String(new Date().getFullYear());
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const subject = `Loan enquiry from ${name}`;
  const body = [
    `Name: ${name}`,
    `Phone: ${String(data.get("phone") || "").trim()}`,
    `City: ${String(data.get("city") || "").trim()}`,
    `Loan: ${String(data.get("loan") || "").trim()}`,
    "",
    String(data.get("message") || "").trim(),
  ].join("\n");

  window.location.href = `mailto:capitalnineservices@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
