document.addEventListener("DOMContentLoaded", () => {
  const consultBtn = document.getElementById("consultBtn");
  const consultModal = document.getElementById("consultModal");

  if (!consultBtn || !consultModal) return;

  const toggleModal = (open) => {
    consultModal.classList.toggle("modal--open", open);
    consultModal.setAttribute("aria-hidden", String(!open));
  };

  consultBtn.addEventListener("click", () => toggleModal(true));

  consultModal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => toggleModal(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleModal(false);
  });
});
