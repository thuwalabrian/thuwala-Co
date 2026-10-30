const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("header nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

const form = document.querySelector("#project-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const text = [
      "Hello Thuwala Co.,",
      "",
      `Name: ${data.name || ""}`,
      `Email: ${data.email || ""}`,
      `Organisation: ${data.org || ""}`,
      `Need: ${data.need || ""}`,
      "",
      data.message || "",
    ].join("\n");
    const url = `https://wa.me/265887873006?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  });
}
