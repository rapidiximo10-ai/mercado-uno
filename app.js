// CONFIGURACIÓN DE LA TIENDA
// Escribe tu número con código de país, solo números.
// Ejemplo El Salvador: 50370000000 (reemplázalo por tu número real).
const STORE = {
  name: "Market one",
  whatsapp: "50378711831",
  phone: "78711831"
};

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const pills = document.getElementById("categoryPills");
const emptyState = document.getElementById("emptyState");


document.title = `${STORE.name} | Catálogo`;
document.getElementById("storeName").textContent = STORE.name;
document.getElementById("footerStoreName").textContent = STORE.name;
document.getElementById("year").textContent = new Date().getFullYear();

function whatsappLink(message = "Hola, quisiera información sobre sus productos.") {
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
}
["headerWhatsApp","contactWhatsApp","floatingWhatsApp"].forEach(id => {
  document.getElementById(id).href = whatsappLink();
});

const categories = ["Todos", ...new Set(PRODUCTS.map(p => p.category))];
categories.forEach(category => {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category === "Todos" ? "Todas las categorías" : category;
  categoryFilter.appendChild(option);
  const button = document.createElement("button");
  button.className = "pill" + (category === "Todos" ? " active" : "");
  button.textContent = category;
  button.type = "button";
  button.addEventListener("click", () => {
    categoryFilter.value = category;
    document.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p === button));
    renderProducts();
  });
  pills.appendChild(button);
});

function money(value) {
  return new Intl.NumberFormat("es-SV", {style:"currency", currency:"USD"}).format(value);
}
function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let list = PRODUCTS.filter(p =>
    (category === "Todos" || p.category === category) &&
    `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term)
  );
  if (sortFilter.value === "price-low") list.sort((a,b) => a.price-b.price);
  if (sortFilter.value === "price-high") list.sort((a,b) => b.price-a.price);
  if (sortFilter.value === "name") list.sort((a,b) => a.name.localeCompare(b.name, "es"));

  document.getElementById("productCount").textContent = `${list.length} producto(s)`;
  grid.innerHTML = list.map(p => {
    const message = `Hola, me interesa este producto: ${p.name}. ¿Me pueden dar más información?`;
    const image = p.image
      ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">`
      : `<span class="image-placeholder">▧</span>`;
    return `<article class="product-card">
      <div class="product-image">${image}<span class="product-category">${p.category}</span></div>
      <div class="product-info">
        <h3>${escapeHTML(p.name)}</h3>
        <p class="product-description">${escapeHTML(p.description)}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><span class="status">${escapeHTML(p.status)}</span></div>
        <a class="ask-btn" href="${whatsappLink(message)}" target="_blank" rel="noopener">Consultar por WhatsApp ↗</a>
      </div>
    </article>`;
  }).join("");
  emptyState.hidden = list.length !== 0;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", () => {
  document.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.textContent === categoryFilter.value));
  renderProducts();
});
sortFilter.addEventListener("change", renderProducts);
renderProducts();

