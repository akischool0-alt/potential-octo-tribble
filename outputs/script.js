const menuButton = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const year = document.querySelector("[data-year]");
const whatsappForm = document.querySelector("[data-whatsapp-form]");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

if (whatsappForm) {
  whatsappForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(whatsappForm);
    const parentName = data.get("Parent name") || "";
    const studentClass = data.get("Student class") || "";
    const phoneNumber = data.get("Phone number") || "";
    const message = data.get("Message") || "";
    const text = [
      "New admission enquiry for A. K. International School",
      "",
      `Parent name: ${parentName}`,
      `Student class: ${studentClass}`,
      `Phone number: ${phoneNumber}`,
      `Message: ${message || "Not provided"}`
    ].join("\n");

    window.location.href = `https://wa.me/918406870301?text=${encodeURIComponent(text)}`;
  });
}
