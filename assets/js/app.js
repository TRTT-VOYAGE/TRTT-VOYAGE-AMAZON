(() => {
  "use strict";
  const grid = document.getElementById("product-grid");
  const search = document.getElementById("search");
  const category = document.getElementById("category");
  const count = document.getElementById("item-count");
  const empty = document.getElementById("empty-state");
  const error = document.getElementById("load-error");
  let products = [];

  function render() {
    const term = search.value.trim().toLocaleLowerCase();
    const selected = category.value;
    const visible = products.filter((item) => {
      const matchesTerm = item.name.toLocaleLowerCase().includes(term);
      const matchesCategory = selected === "all" || item.category === selected;
      return matchesTerm && matchesCategory;
    });
    grid.replaceChildren();
    for (const item of visible) {
      const card = document.createElement("article");
      card.className = "product-card";
      const index = document.createElement("p");
      index.className = "product-index";
      index.textContent = `TRTT PICK ${String(item.id).padStart(2, "0")}`;
      const tag = document.createElement("p");
      tag.className = "product-category";
      tag.textContent = item.categoryLabel;
      const title = document.createElement("h3");
      title.textContent = item.name;
      const note = document.createElement("p");
      note.className = "product-note";
      note.textContent = "Open the supplied link to review the current Amazon listing.";
      const link = document.createElement("a");
      link.className = "product-link";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "sponsored nofollow noopener noreferrer";
      link.textContent = "View this item on Amazon ↗";
      link.setAttribute("aria-label", `View ${item.name} on Amazon (opens in a new tab)`);
      card.append(index, tag, title, note, link);
      grid.append(card);
    }
    count.textContent = `${visible.length} of ${products.length} approved items`;
    empty.hidden = visible.length !== 0;
  }

  async function init() {
    try {
      const response = await fetch("data/products.json", { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Catalog request failed");
      const data = await response.json();
      if (!Array.isArray(data.products) || data.products.length !== 6) throw new Error("Unexpected catalog size");
      products = data.products;
      render();
    } catch {
      error.hidden = false;
      count.textContent = "Catalog unavailable";
    } finally {
      grid.setAttribute("aria-busy", "false");
    }
  }

  search.addEventListener("input", render);
  category.addEventListener("change", render);
  init();
})();
