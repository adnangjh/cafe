/* menu.js */

const MENU_ITEMS = [
  { id:1,  name:"Espresso Noir",       cat:"coffee",   price:3.5,  rating:5, desc:"Rich single-origin espresso with dark chocolate undertones.", img:"https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80" },
  { id:2,  name:"Caramel Latte",       cat:"coffee",   price:5.0,  rating:4, desc:"Velvety steamed milk, espresso & house-made caramel drizzle.", img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80" },
  { id:3,  name:"Matcha Cloud",        cat:"coffee",   price:5.5,  rating:5, desc:"Ceremonial matcha, oat milk foam & a hint of wildflower honey.", img:"https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80" },
  { id:4,  name:"Flat White",          cat:"coffee",   price:4.5,  rating:5, desc:"Double ristretto with velvety micro-foam — our bestseller.", img:"https://images.unsplash.com/photo-1485808191679-5f86510bd9d3?w=400&q=80" },
  { id:5,  name:"Cold Brew Tonic",     cat:"cold",     price:6.0,  rating:4, desc:"18-hour cold-brew over sparkling tonic with orange peel twist.", img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
  { id:6,  name:"Mango Iced Tea",      cat:"cold",     price:5.5,  rating:4, desc:"House-brewed green tea with fresh mango purée and mint.", img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80" },
  { id:7,  name:"Croissant au Beurre", cat:"snacks",   price:4.5,  rating:5, desc:"Buttery, flaky layers — baked fresh every morning at dawn.", img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80" },
  { id:8,  name:"Avocado Toast",       cat:"snacks",   price:9.0,  rating:4, desc:"Sourdough, smashed avo, poached egg & house chilli flakes.", img:"https://images.unsplash.com/photo-1603046891744-1f0a70929e79?w=400&q=80" },
  { id:9,  name:"Truffle Grilled Cheese", cat:"snacks",price:11.0, rating:5, desc:"Aged gruyère, black truffle oil on artisan sourdough.", img:"https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&q=80" },
  { id:10, name:"Tiramisu Slice",      cat:"desserts", price:7.5,  rating:5, desc:"Authentic Italian tiramisu with espresso-soaked ladyfingers.", img:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80" },
  { id:11, name:"Chocolate Lava",      cat:"desserts", price:8.5,  rating:5, desc:"Warm dark chocolate fondant with vanilla bean ice cream.", img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80" },
  { id:12, name:"Berry Pavlova",       cat:"desserts", price:7.0,  rating:4, desc:"Crispy meringue, whipped cream & fresh seasonal berries.", img:"https://images.unsplash.com/photo-1488477181212-2b0b1c7f3e3b?w=400&q=80" },
];

let activeFilter = 'all';

function renderMenu(filter = 'all') {
  const grid = document.getElementById('menu-grid');
  const countEl = document.getElementById('result-count');
  if (!grid) return;

  const filtered = filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === filter);
  if (countEl) countEl.textContent = `Showing ${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;

  grid.innerHTML = filtered.map((item, idx) => `
    <div class="menu-card reveal" style="animation-delay:${idx * 0.06}s">
      <div class="menu-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="menu-badge">${item.cat}</span>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-top">
          <div class="menu-card-name">${item.name}</div>
          <div class="menu-card-price">$${item.price.toFixed(2)}</div>
        </div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-footer">
          <div class="stars">${'★'.repeat(item.rating)}${'☆'.repeat(5-item.rating)}</div>
          <button class="add-to-cart" onclick='CartManager.add(${JSON.stringify(item)})'>+</button>
        </div>
      </div>
    </div>
  `).join('');

  // Reveal newly rendered cards
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderMenu();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.cat;
      renderMenu(activeFilter);
    });
  });
});
