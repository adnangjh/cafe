/* ============================================================
   NOIR & CREAM — Shared JavaScript (main.js)
   ============================================================ */

// ── Cart State ──────────────────────────────────────────────
const CartManager = {
  items: JSON.parse(localStorage.getItem('nc_cart') || '[]'),

  save() { localStorage.setItem('nc_cart', JSON.stringify(this.items)); },

  add(item) {
    const ex = this.items.find(i => i.id === item.id);
    if (ex) ex.qty++;
    else this.items.push({ ...item, qty: 1 });
    this.save();
    this.updateBadge();
    this.renderCart();
    showToast(`${item.name} added to cart ☕`);
  },

  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save(); this.updateBadge(); this.renderCart();
  },

  updateQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(id);
    else { this.save(); this.updateBadge(); this.renderCart(); }
  },

  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },

  updateBadge() {
    const badges = document.querySelectorAll('.cart-count');
    const c = this.count();
    badges.forEach(b => { b.textContent = c; b.style.display = c > 0 ? 'flex' : 'none'; });
  },

  renderCart() {
    const body = document.querySelector('.cart-body');
    if (!body) return;
    if (this.items.length === 0) {
      body.innerHTML = `<div class="cart-empty">
        <div class="cart-empty-icon">☕</div>
        <p>Your cart is empty.<br>Add something delicious!</p>
      </div>`;
      document.querySelector('.cart-footer').style.display = 'none';
      return;
    }
    document.querySelector('.cart-footer').style.display = 'block';
    body.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="CartManager.updateQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="CartManager.updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-btn" onclick="CartManager.remove(${item.id})" title="Remove">✕</button>
      </div>
    `).join('');
    const tot = document.querySelector('.cart-total strong');
    if (tot) tot.textContent = '$' + this.total().toFixed(2);
  }
};

// ── Toast Notification ──────────────────────────────────────
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText = `
      position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(80px);
      background:linear-gradient(135deg,#d4a853,#8b5e3c);
      color:#1a0f0a;padding:12px 28px;border-radius:100px;
      font-family:'DM Sans',sans-serif;font-size:0.85rem;font-weight:600;
      box-shadow:0 8px 32px rgba(0,0,0,0.4);z-index:9999;
      transition:transform 0.4s cubic-bezier(0.4,0,0.2,1);
      white-space:nowrap;
    `;
    document.body.appendChild(t);
  }
  t.textContent = msg;
  setTimeout(() => { t.style.transform = 'translateX(-50%) translateY(0)'; }, 10);
  setTimeout(() => { t.style.transform = 'translateX(-50%) translateY(80px)'; }, 2800);
}

// ── Loader ──────────────────────────────────────────────────
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1800);
  });
}

// ── Navbar Scroll ───────────────────────────────────────────
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ── Active Nav Link ─────────────────────────────────────────
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
}

// ── Mobile Menu ─────────────────────────────────────────────
function initMobileMenu() {
  const btn = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-nav');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

// ── Theme Toggle ────────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('nc_theme') || 'dark';
  document.body.classList.toggle('light', saved === 'light');
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.textContent = saved === 'dark' ? '☀️' : '🌙';
    btn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light');
      const theme = isLight ? 'light' : 'dark';
      localStorage.setItem('nc_theme', theme);
      document.querySelectorAll('.theme-btn').forEach(b => b.textContent = isLight ? '🌙' : '☀️');
    });
  });
}

// ── Cart Drawer ─────────────────────────────────────────────
function initCart() {
  const overlay = document.querySelector('.cart-overlay');
  const drawer = document.querySelector('.cart-drawer');
  if (!overlay || !drawer) return;

  document.querySelectorAll('.cart-open-btn').forEach(btn =>
    btn.addEventListener('click', () => {
      overlay.classList.add('open');
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    })
  );
  overlay.addEventListener('click', closeCart);
  document.querySelector('.cart-close-btn')?.addEventListener('click', closeCart);

  CartManager.renderCart();
  CartManager.updateBadge();
}
function closeCart() {
  document.querySelector('.cart-overlay')?.classList.remove('open');
  document.querySelector('.cart-drawer')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Scroll Reveal ───────────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

// ── Shared HTML Injector ────────────────────────────────────
function buildNavbar() {
  const page = location.pathname.split('/').pop() || 'index.html';
  const links = [
    ['index.html','Home'],['menu.html','Menu'],['about.html','About'],
    ['gallery.html','Gallery'],['contact.html','Contact']
  ];
  return `
  <div id="loader">
    <div class="loader-logo">NOIR & CREAM</div>
    <div class="loader-sub">Artisan Coffee · Est. 2019</div>
    <div class="loader-bar"><div class="loader-fill"></div></div>
  </div>

  <nav class="navbar">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">NOIR <span>&</span> CREAM</a>
      <ul class="nav-links">
        ${links.map(([href,label]) => `<li><a href="${href}" ${href===page?'class="active"':''}>${label}</a></li>`).join('')}
      </ul>
      <div class="nav-actions">
        <button class="icon-btn theme-btn" title="Toggle Theme">☀️</button>
        <button class="icon-btn cart-open-btn" title="Cart">
          🛒<span class="cart-count" style="display:none">0</span>
        </button>
        <button class="hamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>

  <nav class="mobile-nav">
    ${links.map(([href,label]) => `<a href="${href}" ${href===page?'class="active"':''}>${label}</a>`).join('')}
  </nav>

  <!-- Cart Drawer -->
  <div class="cart-overlay"></div>
  <div class="cart-drawer">
    <div class="cart-header">
      <h3>Your Order 🛒</h3>
      <button class="icon-btn cart-close-btn">✕</button>
    </div>
    <div class="cart-body"></div>
    <div class="cart-footer" style="display:none">
      <div class="cart-total"><span>Total</span><strong>$0.00</strong></div>
      <button class="btn-primary" style="width:100%;justify-content:center">Checkout →</button>
    </div>
  </div>`;
}

function buildFooter() {
  return `
  <footer>
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand-logo">NOIR & CREAM</div>
          <p>Where every cup is a craft and every moment is savoured. Visit us in the heart of Melbourne.</p>
          <div class="footer-socials">
            <a class="social-btn" href="#" aria-label="Twitter">𝕏</a>
            <a class="social-btn" href="#" aria-label="Instagram">IG</a>
            <a class="social-btn" href="#" aria-label="Facebook">FB</a>
            <a class="social-btn" href="#" aria-label="YouTube">YT</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Navigate</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="menu.html">Menu</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="gallery.html">Gallery</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Opening Hours</h4>
          <ul>
            <li><span>Mon – Fri: 7am – 9pm</span></li>
            <li><span>Saturday: 8am – 10pm</span></li>
            <li><span>Sunday: 8am – 8pm</span></li>
            <li><span>Holidays: 9am – 6pm</span></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><span>42 Roast Lane, Melbourne</span></li>
            <li><span>hello@noirandcream.com</span></li>
            <li><span>+61 3 9123 4567</span></li>
            <li><a href="contact.html">Make a Reservation</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span class="footer-copy">© 2025 Noir & Cream. All rights reserved.</span>
        <span class="footer-copy">Crafted with ♥ for coffee lovers</span>
      </div>
    </div>
  </footer>`;
}

// ── DOMContentLoaded ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Inject nav & footer
  const navMount = document.getElementById('nav-mount');
  const footerMount = document.getElementById('footer-mount');
  if (navMount)    navMount.innerHTML  = buildNavbar();
  if (footerMount) footerMount.innerHTML = buildFooter();

  // Init shared modules
  initLoader();
  initNavbar();
  setActiveNav();
  initMobileMenu();
  initTheme();
  initCart();
  initReveal();
});
