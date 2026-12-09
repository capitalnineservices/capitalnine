const header = document.querySelector("[data-header]");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const year = document.querySelector("#year");
const enquiry = document.querySelector("#enquiry");
const creditForm = document.querySelector("#credit-form");

const setNav = (open) => {
  if (!nav || !toggle) return;
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-open", open);
};

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    setNav(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNav(false);
  });
}

const onScroll = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const map = document.querySelector(".india-map");
const mapReadout = document.querySelector("#map-readout");
if (map) {
  const pins = [...map.querySelectorAll(".pin")];
  const showPin = (pin) => {
    pins.forEach((item) => item.classList.toggle("is-on", item === pin));
    if (!mapReadout) return;
    const name = pin.dataset.name || "";
    const role = pin.dataset.role === "hq" ? "Head office" : pin.dataset.role === "branch" ? "Branch" : "Major city";
    mapReadout.textContent = `${name} · ${role}`;
  };
  pins.forEach((pin) => {
    pin.addEventListener("click", () => showPin(pin));
    pin.addEventListener("mouseenter", () => showPin(pin));
    pin.addEventListener("focus", () => showPin(pin));
    pin.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showPin(pin);
      }
    });
  });
}

document.querySelectorAll("[data-enquiry]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = enquiry?.querySelector("[name=about]");
    if (select) select.value = link.dataset.enquiry;
  });
});

const normalizeMobile = (value) => {
  let digits = String(value || "").replace(/[\s-]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits;
};

const normalizePan = (value) => String(value || "").replace(/\s/g, "").toUpperCase();

if (enquiry) {
  enquiry.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(enquiry);
    const name = String(data.get("name") || "").trim();
    const subject = `Enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Phone: ${String(data.get("phone") || "").trim()}`,
      `City: ${String(data.get("city") || "").trim()}`,
      `About: ${String(data.get("about") || "").trim()}`,
      "",
      String(data.get("message") || "").trim(),
    ].join("\n");

    window.location.href = `mailto:capitalnineservices@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

if (creditForm) {
  const error = creditForm.querySelector("#credit-error");
  const success = creditForm.querySelector("#credit-success");
  const fields = creditForm.querySelector(".credit-fields");
  const panInput = creditForm.querySelector("[name=pan]");
  const mobileInput = creditForm.querySelector("[name=mobile]");

  const showError = (message) => {
    if (!error) return;
    error.hidden = !message;
    error.textContent = message || "";
  };

  panInput?.addEventListener("input", () => showError(""));
  mobileInput?.addEventListener("input", () => showError(""));

  creditForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(creditForm);
    const name = String(data.get("name") || "").trim();
    const mobile = normalizeMobile(data.get("mobile"));
    const pan = normalizePan(data.get("pan"));

    if (name.length < 2) {
      showError("Enter your name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      showError("Enter a 10-digit Indian mobile number.");
      return;
    }
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
      showError("Enter a PAN in the form ABCDE1234F. It stays in this browser.");
      return;
    }

    showError("");
    if (fields) fields.hidden = true;
    if (success) {
      const nameSlot = success.querySelector("[data-credit-name]");
      if (nameSlot) nameSlot.textContent = name;
      const mail = success.querySelector("[data-credit-mail]");
      if (mail) {
        const subject = "Free credit score enquiry";
        const body = [
          `Name: ${name}`,
          `Mobile: ${mobile}`,
          "",
          "Please help with a free credit score check.",
          "PAN was entered on the website only to check the format. It was not included in this email.",
        ].join("\n");
        mail.href = `mailto:capitalnineservices@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
      success.hidden = false;
    }
  });
}
