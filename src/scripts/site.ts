const toggle = document.querySelector<HTMLButtonElement>(".nav-toggle");
const nav = document.querySelector<HTMLElement>(".site-nav");

function setMenu(open: boolean) {
  if (!toggle || !nav) return;
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
  document.body.style.overflow = open ? "hidden" : "";
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = document.querySelectorAll<HTMLElement>(".reveal");

if (reduceMotion) {
  reveals.forEach((el) => el.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px -4% 0px" },
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

const form = document.querySelector<HTMLFormElement>("#project-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const text = [
      "Hello Thuwala Co.,",
      "",
      `Name: ${data.name ?? ""}`,
      `Email: ${data.email ?? ""}`,
      `Organisation: ${data.org ?? ""}`,
      `Need: ${data.need ?? ""}`,
      "",
      String(data.message ?? ""),
    ].join("\n");
    const number = form.dataset.whatsapp ?? "265887873006";
    const link = document.createElement("a");
    link.href = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
    const status = form.querySelector<HTMLElement>(".form-status");
    if (status) {
      status.hidden = false;
      status.replaceChildren();
      status.append("WhatsApp should now be open with your brief. If it did not appear, ");
      const fallback = document.createElement("a");
      fallback.href = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      fallback.textContent = "open WhatsApp here";
      status.append(fallback, ".");
    }
  });
}
