const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

let menuController: AbortController | null = null;
let formController: AbortController | null = null;
let revealObserver: IntersectionObserver | null = null;
let revealFallback = 0;

function prefersReducedMotion() {
  return reduceMotionQuery.matches;
}

function getMenuParts() {
  return {
    toggle: document.querySelector<HTMLButtonElement>(".nav-toggle"),
    nav: document.querySelector<HTMLElement>(".site-nav"),
    backdrop: document.querySelector<HTMLElement>("[data-nav-backdrop]"),
  };
}

function setMenu(open: boolean) {
  const { toggle, nav, backdrop } = getMenuParts();
  if (!toggle || !nav) return;

  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
  document.body.classList.toggle("nav-open", open);
  document.body.style.overflow = open ? "hidden" : "";

  if (backdrop) {
    backdrop.hidden = false;
    backdrop.classList.toggle("is-open", open);
    backdrop.setAttribute("aria-hidden", String(!open));
  }
}

function closeMenu(restoreFocus = false) {
  const { toggle, nav } = getMenuParts();
  if (!nav?.classList.contains("is-open")) {
    setMenu(false);
    return;
  }
  setMenu(false);
  if (restoreFocus) toggle?.focus();
}

function initMenu() {
  menuController?.abort();
  menuController = new AbortController();
  const { signal } = menuController;
  const { toggle, nav, backdrop } = getMenuParts();

  closeMenu();

  if (!toggle || !nav) return;

  toggle.addEventListener(
    "click",
    () => {
      setMenu(!nav.classList.contains("is-open"));
    },
    { signal },
  );

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu(), { signal });
  });

  backdrop?.addEventListener("click", () => closeMenu(true), { signal });

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu(true);
      }
    },
    { signal },
  );
}

function showReveal(el: HTMLElement) {
  el.classList.add("is-visible");
}

function initReveals() {
  revealObserver?.disconnect();
  window.clearTimeout(revealFallback);

  const reveals = [...document.querySelectorAll<HTMLElement>(".reveal")];

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    reveals.forEach(showReveal);
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showReveal(entry.target as HTMLElement);
          revealObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px -4% 0px" },
  );

  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
    if (inView) {
      showReveal(el);
    } else {
      revealObserver?.observe(el);
    }
  });

  revealFallback = window.setTimeout(() => {
    document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        showReveal(el);
      }
    });
  }, 900);
}

function initForm() {
  formController?.abort();
  formController = new AbortController();
  const { signal } = formController;
  const form = document.querySelector<HTMLFormElement>("#project-form");
  if (!form) return;

  form.addEventListener(
    "submit",
    (event) => {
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
      const number = form.dataset.whatsapp ?? "265887580622";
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
    },
    { signal },
  );
}

function initSite() {
  initMenu();
  initReveals();
  initForm();
}

initSite();
document.addEventListener("astro:page-load", initSite);
document.addEventListener("astro:before-swap", () => closeMenu());
reduceMotionQuery.addEventListener("change", initReveals);
