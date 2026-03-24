/* home.js — Home Page Logic */

const FEATURED_ITEMS = [
  { id:1, name:"Espresso Noir",   category:"coffee",   price:3.5, rating:5, desc:"Rich, bold single-origin espresso with dark chocolate notes.", img:"https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80" },
  { id:2, name:"Caramel Latte",   category:"coffee",   price:5.0, rating:4, desc:"Velvety steamed milk, espresso & house-made caramel drizzle.", img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80" },
  { id:5, name:"Croissant au Beurre", category:"snacks", price:4.5, rating:5, desc:"Buttery, flaky layers — baked fresh every morning at dawn.", img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80" },
];

function renderFeaturedMenu() {
  const grid = document.getElementById('featured-menu');
  if (!grid) return;
  grid.innerHTML = FEATURED_ITEMS.map((item, i) => `
    <div class="menu-card reveal" style="animation-delay:${i * 0.1}s">
      <div class="menu-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="menu-badge">${item.category}</span>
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
  // Re-observe newly created reveal elements
  const obs = new IntersectionObserver(e => e.forEach(en => { if(en.isIntersecting){en.target.classList.add('visible');obs.unobserve(en.target);} }), {threshold:0.12});
  grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// Animated counters
function animateCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = target >= 1000
        ? (current >= 1000 ? Math.round(current/1000) + 'k+' : Math.round(current) + '+')
        : Math.round(current) + (target > 8 ? '+' : '+');
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// Trigger counter when stats section is visible
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) { animateCounters(); statsObs.disconnect(); } });
}, { threshold: 0.3 });

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedMenu();
  const strip = document.querySelector('.stats-strip');
  if (strip) statsObs.observe(strip);
});
