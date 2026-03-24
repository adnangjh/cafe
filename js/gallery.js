/* gallery.js */

const GALLERY_IMAGES = [
  { src:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80", caption:"Morning ritual begins", cat:"coffee" },
  { src:"https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80", caption:"The heart of our café", cat:"ambiance" },
  { src:"https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80", caption:"Art in every cup", cat:"coffee" },
  { src:"https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900&q=80", caption:"Craft in action", cat:"team" },
  { src:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=80", caption:"The perfect latte", cat:"coffee" },
  { src:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80", caption:"Fresh from the oven", cat:"food" },
  { src:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&q=80", caption:"Sweet indulgence", cat:"food" },
  { src:"https://images.unsplash.com/photo-1439558107-c6e2b5754bca?w=900&q=80", caption:"Warmth & comfort", cat:"ambiance" },
  { src:"https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=900&q=80", caption:"Every corner tells a story", cat:"ambiance" },
  { src:"https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=900&q=80", caption:"Espresso — the soul of it all", cat:"coffee" },
  { src:"https://images.unsplash.com/photo-1603046891744-1f0a70929e79?w=900&q=80", caption:"Avocado toast, perfected", cat:"food" },
  { src:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=80", caption:"The team behind the magic", cat:"team" },
];

let currentIndex = 0;
let filteredImages = [...GALLERY_IMAGES];

function renderGallery(cat = 'all') {
  filteredImages = cat === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(i => i.cat === cat);
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = filteredImages.map((img, i) => `
    <div class="gallery-item reveal" data-index="${i}" style="animation-delay:${i * 0.05}s">
      <img src="${img.src}" alt="${img.caption}" loading="lazy">
      <div class="gallery-hover">
        <div class="gallery-caption">${img.caption}</div>
        <div class="gallery-cat">${img.cat}</div>
      </div>
      <div class="gallery-zoom">⤢</div>
    </div>
  `).join('');

  // Attach click
  grid.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(parseInt(el.dataset.index)));
  });

  // Reveal
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function updateLightbox() {
  const img = filteredImages[currentIndex];
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-img').alt = img.caption;
  document.getElementById('lightbox-caption').textContent = img.caption;
  document.getElementById('lightbox-counter').textContent = `${currentIndex + 1} / ${filteredImages.length}`;
}
function prevImage() { currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length; updateLightbox(); }
function nextImage() { currentIndex = (currentIndex + 1) % filteredImages.length; updateLightbox(); }

document.addEventListener('DOMContentLoaded', () => {
  renderGallery();

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-overlay').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', prevImage);
  document.getElementById('lb-next').addEventListener('click', nextImage);

  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.cat);
    });
  });
});
