// =========================================================
// Portofolio M. Yoga Pratama Putra
// =========================================================
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ---------- 1. Loading awal ---------- */
// Tidak menunggu event "load" agar layar tidak tertahan saat internet lambat.
setTimeout(() => {
  $('#loader').classList.add('hidden');
  document.body.classList.add('ready');
}, reducedMotion ? 0 : 1100);

/* ---------- 2. Foto & efek lensa ---------- */
// Foto yang filenya belum ada dihapus, sehingga huruf pengganti yang tampil.
$$('img[data-photo]').forEach((img) => {
  const show = () => img.parentElement.classList.add('has-photo');
  if (img.complete) img.naturalWidth ? show() : img.remove();
  else {
    img.addEventListener('load', show);
    img.addEventListener('error', () => img.remove());
  }
});

const portrait = $('#portrait');
let pointerInside = false;

function moveLens(xPercent, yPercent) {
  portrait.style.setProperty('--x', `${xPercent}%`);
  portrait.style.setProperty('--y', `${yPercent}%`);
}
function followPointer(e) {
  const box = portrait.getBoundingClientRect();
  pointerInside = true;
  moveLens(((e.clientX - box.left) / box.width) * 100, ((e.clientY - box.top) / box.height) * 100);
}
portrait.addEventListener('pointermove', followPointer);
portrait.addEventListener('pointerdown', followPointer);
portrait.addEventListener('pointerleave', () => { pointerInside = false; });

// Saat tidak disentuh, lensa bergerak sendiri perlahan
function driftLens(time) {
  if (!pointerInside && window.scrollY < window.innerHeight) {
    moveLens(50 + Math.sin(time / 1900) * 22, 42 + Math.cos(time / 2600) * 18);
  }
  requestAnimationFrame(driftLens);
}
if (!reducedMotion) requestAnimationFrame(driftLens);

/* ---------- 3. Menu mobile ---------- */
const navbar = $('#navbar');
const navToggle = $('#navToggle');

function setMenu(open) {
  navbar.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}
navToggle.addEventListener('click', () => setMenu(!navbar.classList.contains('open')));
$$('.nav-link').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- 4. Efek saat scroll ---------- */
const sections = $$('main section');
const navLinks = $$('.nav-link');
const parallaxLayers = $$('[data-parallax]');
const timeline = $('#timeline');
const progress = $('#progress');
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  navbar.classList.toggle('scrolled', y > 40);
  progress.style.transform = `scaleX(${maxScroll > 0 ? y / maxScroll : 0})`;

  // Menu aktif sesuai bagian yang sedang dilihat
  let current = 'home';
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
  });
  if (maxScroll - y < 4) current = 'contact';
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));

  // Garis timeline terisi mengikuti scroll
  const box = timeline.getBoundingClientRect();
  const filled = (window.innerHeight * 0.75 - box.top) / box.height;
  timeline.style.setProperty('--line', Math.min(Math.max(filled, 0), 1));

  // Parallax ringan (dibatasi agar lapisan tidak keluar layar)
  if (!reducedMotion) {
    parallaxLayers.forEach((layer) => {
      const shift = Math.max(-220, Math.min(220, y * layer.dataset.parallax));
      layer.style.transform = `translate3d(0, ${shift}px, 0)`;
    });
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- 5. Fade-in & slide-up ---------- */
const observer = new IntersectionObserver((entries) => {
  let order = 0;
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.style.transitionDelay = `${order++ * 0.1}s`;
    el.classList.add('show');
    // Hapus delay setelah muncul supaya efek hover tetap responsif
    setTimeout(() => { el.style.transitionDelay = ''; }, 1200);
    observer.unobserve(el);
  });
}, { threshold: 0.12 });
$$('.reveal').forEach((el) => observer.observe(el));

/* ---------- 6. Cahaya kursor (hanya untuk mouse) ---------- */
if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  const glow = $('#cursorGlow');
  let targetX = 0, targetY = 0, x = 0, y = 0, running = false;

  function follow() {
    x += (targetX - x) * 0.12;
    y += (targetY - y) * 0.12;
    glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    running = Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5;
    if (running) requestAnimationFrame(follow);
  }
  window.addEventListener('pointermove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    glow.classList.add('visible');
    if (!running) { running = true; requestAnimationFrame(follow); }
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => glow.classList.remove('visible'));
}

/* ---------- 7. Partikel melayang ---------- */
const canvas = $('#particles');
const ctx = canvas.getContext('2d');
let particles = [];
let width = 0, height = 0;

function createParticle() {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.5,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    alpha: Math.random() * 0.4 + 0.15,
  };
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  // Jumlah partikel menyesuaikan ukuran layar (maks. 70)
  const count = Math.min(70, Math.floor((width * height) / 20000));
  particles = Array.from({ length: count }, createParticle);
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((p) => {
    p.x = (p.x + p.vx + width) % width;
    p.y = (p.y + p.vy + height) % height;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(150, 175, 215, ${p.alpha})`;
    ctx.fill();
  });
  if (!reducedMotion) requestAnimationFrame(drawParticles);
}

let lastWidth = window.innerWidth;
window.addEventListener('resize', () => {
  // Abaikan perubahan tinggi saja (address bar di HP)
  if (window.innerWidth === lastWidth && window.innerWidth < 820) return;
  lastWidth = window.innerWidth;
  resizeCanvas();
  if (reducedMotion) drawParticles();
});
resizeCanvas();
drawParticles();

/* ---------- 8. Tahun otomatis di footer ---------- */
$('#year').textContent = new Date().getFullYear();
