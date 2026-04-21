document.addEventListener("DOMContentLoaded", () => {
  const productsContainer = document.getElementById("products");
  const filterBtns = document.querySelectorAll(".filter-btn");

  if (!productsContainer || !filterBtns.length) return;

  const productCards = productsContainer.querySelectorAll(".product-card");

  // Переключение активного фильтра и показ/скрытие карточек
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
      btn.classList.add("filter-btn--active");

      productCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.style.display = match ? "" : "none";
      });
    });
  });

  // Уведомление о добавлении товара
  productsContainer.querySelectorAll(".product-card__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "Добавлено ✓";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = "Добавить к заявке";
        btn.disabled = false;
      }, 2000);
    });
  });
});

