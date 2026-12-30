/* =========================================================
 CellaChrom Dynamic JS
 ========================================================= */

// Desktop dropdowns (hover on desktop, click on touch)
const closeTimers = new WeakMap();

document.querySelectorAll('.has-dropdown').forEach(li => {
 const isTouchDevice = () => window.matchMedia('(hover: none)').matches;

 // Hover on desktop only
 li.addEventListener('mouseenter', () => {
 if (isTouchDevice()) return;
 clearTimeout(closeTimers.get(li));
 document.querySelectorAll('.has-dropdown').forEach(d => {
 if (d !== li) d.classList.remove('open');
 });
 li.classList.add('open');
 });

 li.addEventListener('mouseleave', () => {
 if (isTouchDevice()) return;
 closeTimers.set(li, setTimeout(() => li.classList.remove('open'), 150));
 });

 // Click on touch devices / keyboard nav
 li.querySelector('a').addEventListener('click', e => {
 if (!isTouchDevice()) {
 // On desktop let the link navigate; dropdown already shown on hover
 return;
 }
 e.preventDefault();
 const isOpen = li.classList.contains('open');
 document.querySelectorAll('.has-dropdown').forEach(d => d.classList.remove('open'));
 if (!isOpen) li.classList.add('open');
 });
});

// Close on outside click
document.addEventListener('click', e => {
 if (!e.target.closest('.has-dropdown')) {
 document.querySelectorAll('.has-dropdown').forEach(d => d.classList.remove('open'));
 }
});

// Mobile navigation
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

if (hamburger) {
 hamburger.addEventListener('click', () => {
 const open = mobileNav.classList.toggle('open');
 const spans = hamburger.querySelectorAll('span');
 if (open) {
 spans[0].style.transform = 'translateY(7px) rotate(45deg)';
 spans[1].style.opacity = '0';
 spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
 } else {
 spans.forEach(s => (s.style.cssText = ''));
 }
 });
}

document.querySelectorAll('.mobile-toggle').forEach(btn => {
 btn.addEventListener('click', () => {
 const sub = btn.nextElementSibling;
 const isOpen = sub.classList.toggle('open');
 btn.querySelector('.arrow').style.transform = isOpen ? 'rotate(180deg)' : '';
 });
});

// Sticky header (transparent to white on scroll)
const header = document.getElementById('site-header');

window.addEventListener('scroll', () => {
 if (header) {
 header.classList.toggle('scrolled', window.scrollY > 60);
 }
}, { passive: true });

// Scroll reveal
const revealTargets = document.querySelectorAll(
 '.reveal, .product-card, .service-card, .timeline-item, ' +
 '.about-strip-item, .why-text, .why-image, .support-card, ' +
 '.rental-step, .cert-card, .stat'
);

revealTargets.forEach((el, i) => {
 el.classList.add('will-reveal');
 el.style.transitionDelay = `${(i % 4) * 80}ms`;
});

const revealObs = new IntersectionObserver(entries => {
 entries.forEach(e => {
 if (e.isIntersecting) {
 e.target.classList.add('revealed');
 revealObs.unobserve(e.target);
 }
 });
}, { threshold: 0.1 });

revealTargets.forEach(el => revealObs.observe(el));

// Animated number counters
function animateCount(el) {
 const raw = el.dataset.count || el.textContent.replace(/\D/g, '');
 const target = parseInt(raw, 10);
 if (isNaN(target)) return;
 const suffix = el.dataset.suffix || '';
 const prefix = el.dataset.prefix || '';
 const duration = 1400;
 const start = performance.now();

 const tick = now => {
 const p = Math.min((now - start) / duration, 1);
 // ease-out cubic
 const eased = 1 - Math.pow(1 - p, 3);
 el.textContent = prefix + Math.round(eased * target) + suffix;
 if (p < 1) requestAnimationFrame(tick);
 };
 requestAnimationFrame(tick);
}

const counterObs = new IntersectionObserver(entries => {
 entries.forEach(e => {
 if (e.isIntersecting) {
 animateCount(e.target);
 counterObs.unobserve(e.target);
 }
 });
}, { threshold: 0.5 });

document.querySelectorAll('.count-up').forEach(el => counterObs.observe(el));

// Product tabs (index.html)
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
 btn.addEventListener('click', () => {
 const target = btn.dataset.tab;

 tabBtns.forEach(b => b.classList.remove('active'));
 tabPanels.forEach(p => {
 p.classList.remove('active');
 p.style.display = 'none';
 });

 btn.classList.add('active');
 const panel = document.getElementById(target);
 if (panel) {
 panel.style.display = 'block';
 requestAnimationFrame(() => panel.classList.add('active'));
 }

 // Scroll products section into view
 const productsSection = document.getElementById('products');
 if (productsSection) {
 productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
 }
 });
});

// init first tab
if (tabPanels.length) {
 tabPanels.forEach((p, i) => {
 p.style.display = i === 0 ? 'block' : 'none';
 if (i === 0) p.classList.add('active');
 });
}

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
 const q = item.querySelector('.faq-q');
 const a = item.querySelector('.faq-a');
 if (!q || !a) return;

 // wrap in details/summary style
 a.style.maxHeight = '0';
 a.style.overflow = 'hidden';
 a.style.transition = 'max-height 0.35s ease, opacity 0.35s ease';
 a.style.opacity = '0';

 let open = false;

 q.style.cursor = 'pointer';
 q.style.userSelect = 'none';

 // add toggle indicator
 const arrow = document.createElement('span');
 arrow.className = 'faq-arrow';
 arrow.innerHTML = '&#43;';
 q.appendChild(arrow);

 q.addEventListener('click', () => {
 open = !open;
 if (open) {
 a.style.maxHeight = a.scrollHeight + 'px';
 a.style.opacity = '1';
 arrow.innerHTML = '&#8722;';
 item.classList.add('faq-open');
 } else {
 a.style.maxHeight = '0';
 a.style.opacity = '0';
 arrow.innerHTML = '&#43;';
 item.classList.remove('faq-open');
 }
 });
});

// Hero background (soft scientific motion)
const hero = document.querySelector('.hero');
const canvas = document.getElementById('hero-canvas');
if (hero && canvas) {
 document.body.classList.add('home-reference-theme');

 const ctx = canvas.getContext('2d');
 const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
 const rand = (a, b) => Math.random() * (b - a) + a;

 let width = 0;
 let height = 0;
 let blobs = [];
 let rings = [];
 let dust = [];
 let rafId = 0;

 const setCanvasSize = () => {
 width = hero.offsetWidth;
 height = hero.offsetHeight;

 const dpr = Math.min(window.devicePixelRatio || 1, 2);
 canvas.width = Math.round(width * dpr);
 canvas.height = Math.round(height * dpr);
 canvas.style.width = `${width}px`;
 canvas.style.height = `${height}px`;
 ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 };

 const buildScene = () => {
 const compact = width < 768;
 const area = width * height;
 const orbCount = compact ? 6 : 9;
 const ringCount = compact ? 5 : 8;
 const dustCount = Math.max(compact ? 22 : 40, Math.floor(area / 36000));

 blobs = Array.from({ length: orbCount }, (_, index) => {
 const largeOrb = index < 3;
 return {
 x: rand(width * 0.08, width * 0.92),
 y: rand(height * 0.06, height * 0.9),
 radius: rand(largeOrb ? 120 : 70, largeOrb ? 220 : 130),
 offsetX: rand(18, 42),
 offsetY: rand(14, 34),
 speed: rand(0.18, 0.48),
 phase: rand(0, Math.PI * 2),
 hue: index % 2 === 0 ? [84, 191, 230] : [255, 255, 255],
 alpha: largeOrb ? rand(0.18, 0.28) : rand(0.12, 0.2),
 };
 });

 rings = Array.from({ length: ringCount }, (_, index) => ({
 x: rand(width * 0.04, width * 0.96),
 y: rand(height * 0.08, height * 0.95),
 radius: rand(compact ? 44 : 56, compact ? 110 : 160),
 stretchX: rand(0.72, 1.22),
 stretchY: rand(0.72, 1.22),
 lineWidth: rand(0.9, 1.8),
 alpha: rand(0.08, 0.2),
 speed: rand(0.12, 0.28),
 phase: rand(0, Math.PI * 2),
 tint: index % 3 === 0 ? '84, 191, 230' : '255, 255, 255',
 }));

 dust = Array.from({ length: dustCount }, () => ({
 x: rand(0, width),
 y: rand(0, height),
 radius: rand(1, 2.6),
 alpha: rand(0.18, 0.45),
 speedX: rand(-0.05, 0.05),
 speedY: rand(-0.04, 0.04),
 }));
 };

 const drawBlob = (blob, time) => {
 const x = blob.x + Math.cos(time * blob.speed + blob.phase) * blob.offsetX;
 const y = blob.y + Math.sin(time * (blob.speed * 0.9) + blob.phase) * blob.offsetY;
 const gradient = ctx.createRadialGradient(
 x - blob.radius * 0.32,
 y - blob.radius * 0.3,
 blob.radius * 0.12,
 x,
 y,
 blob.radius
 );

 gradient.addColorStop(0, `rgba(${blob.hue.join(',')}, ${blob.alpha})`);
 gradient.addColorStop(0.58, `rgba(${blob.hue.join(',')}, ${blob.alpha * 0.42})`);
 gradient.addColorStop(1, `rgba(${blob.hue.join(',')}, 0)`);

 ctx.fillStyle = gradient;
 ctx.beginPath();
 ctx.arc(x, y, blob.radius, 0, Math.PI * 2);
 ctx.fill();
 };

 const drawRing = (ring, time) => {
 const x = ring.x + Math.sin(time * ring.speed + ring.phase) * 10;
 const y = ring.y + Math.cos(time * ring.speed + ring.phase) * 8;

 ctx.save();
 ctx.translate(x, y);
 ctx.rotate(Math.sin(time * ring.speed + ring.phase) * 0.22);
 ctx.scale(ring.stretchX, ring.stretchY);
 ctx.strokeStyle = `rgba(${ring.tint}, ${ring.alpha})`;
 ctx.lineWidth = ring.lineWidth;
 ctx.setLineDash([ring.radius * 0.18, ring.radius * 0.11]);
 ctx.beginPath();
 ctx.arc(0, 0, ring.radius, 0, Math.PI * 2);
 ctx.stroke();
 ctx.restore();
 };

 const drawDust = () => {
 dust.forEach(point => {
 point.x += point.speedX;
 point.y += point.speedY;

 if (point.x < -8) point.x = width + 8;
 if (point.x > width + 8) point.x = -8;
 if (point.y < -8) point.y = height + 8;
 if (point.y > height + 8) point.y = -8;

 ctx.beginPath();
 ctx.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
 ctx.fillStyle = `rgba(104, 141, 166, ${point.alpha})`;
 ctx.fill();
 });
 };

 const paint = now => {
 const time = now * 0.00035;
 ctx.clearRect(0, 0, width, height);

 blobs.forEach(blob => drawBlob(blob, time));
 rings.forEach(ring => drawRing(ring, time));
 drawDust();

 if (!reducedMotion.matches) {
 rafId = requestAnimationFrame(paint);
 }
 };

 const renderScene = () => {
 cancelAnimationFrame(rafId);
 setCanvasSize();
 buildScene();

 if (reducedMotion.matches) {
 paint(0);
 return;
 }

 rafId = requestAnimationFrame(paint);
 };

 renderScene();
 window.addEventListener('resize', renderScene, { passive: true });
 reducedMotion.addEventListener('change', renderScene);
}

// Typing effect for hero subtitle
const typingEl = document.getElementById('typing-text');
if (typingEl) {
 const phrases = [
 'Advanced Chiral HPLC Columns',
 'Polysaccharide-Based CSP Technology',
 'Exclusive Crown Acid Stationary Phases',
 'High-Performance Separation Science',
 ];
 let pi = 0, ci = 0, deleting = false;

 const type = () => {
 const current = phrases[pi];
 typingEl.textContent = deleting
 ? current.slice(0, ci--)
 : current.slice(0, ci++);

 if (!deleting && ci === current.length + 1) {
 deleting = true;
 setTimeout(type, 1800);
 return;
 }
 if (deleting && ci === 0) {
 deleting = false;
 pi = (pi + 1) % phrases.length;
 }
 setTimeout(type, deleting ? 40 : 75);
 };
 setTimeout(type, 600);
}

// Active nav: highlight the top-level tab for the section this page belongs to,
// plus the matching item inside its dropdown.
const currentPath = location.pathname.split('/').pop() || 'index.html';
const navSections = {
 'products.html': 'products.html',
 'chiral-columns.html': 'products.html',
 'general-columns.html': 'products.html',
 'guard-columns.html': 'products.html',
 'technical-support.html': 'technical-support.html',
 'column-rental.html': 'technical-support.html',
 'screening-services.html': 'technical-support.html'
};
const currentSection = navSections[currentPath] || currentPath;

function markActiveNav() {
 const hash = location.hash;
 document.querySelectorAll('.main-nav > ul > li > a, .mobile-nav > ul > li > a, .mobile-nav .mobile-toggle').forEach(a => {
  const href = a.getAttribute('href');
  const isActive = href ? href.split('#')[0] === currentSection
   : a.closest('.mobile-dropdown') && currentSection === 'products.html';
  a.classList.toggle('active', !!isActive);
 });
 // Dropdown items: exact page + hash match first, else page match on the section title links
 const subLinks = document.querySelectorAll('.main-nav .dropdown a, .mobile-submenu a');
 let matches = [...subLinks].filter(a => a.getAttribute('href') === currentPath + hash);
 if (!matches.length) {
  matches = [...subLinks].filter(a => a.classList.contains('mega-col-title') && a.getAttribute('href').split('#')[0] === currentPath);
 }
 subLinks.forEach(a => a.classList.toggle('active', matches.includes(a)));
}
markActiveNav();
window.addEventListener('hashchange', markActiveNav);

// Home hero slider (3 slides, auto-advance, dots + arrows, pauses on hover)
const slider = document.getElementById('hero-slider');
if (slider) {
 const slides = [...slider.querySelectorAll('.hero-slide')];
 const dots = [...slider.querySelectorAll('.hero-dots button')];
 let current = 0;
 let timer = 0;
 const show = i => {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => {
   s.classList.toggle('is-active', n === current);
   s.setAttribute('aria-hidden', n === current ? 'false' : 'true');
   s.querySelectorAll('a').forEach(a => (a.tabIndex = n === current ? 0 : -1));
  });
  dots.forEach((d, n) => d.classList.toggle('is-active', n === current));
 };
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start = () => { if (!reduced) { clearInterval(timer); timer = setInterval(() => show(current + 1), 6000); } };
 const stop = () => clearInterval(timer);
 dots.forEach((d, n) => d.addEventListener('click', () => { show(n); start(); }));
 slider.querySelector('.hero-prev')?.addEventListener('click', () => { show(current - 1); start(); });
 slider.querySelector('.hero-next')?.addEventListener('click', () => { show(current + 1); start(); });
 slider.addEventListener('mouseenter', stop);
 slider.addEventListener('mouseleave', start);
 slider.addEventListener('focusin', stop);
 // Swipe on touch screens
 let touchX = null;
 slider.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
 slider.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); start(); }
  touchX = null;
 });
 show(0);
 start();
}

// Chiral page tabs: two families (Polysaccharide, CrownSil), each with sub-tabs.
// Links: #polysaccharide, #cellulosil, #amylosil, #crownsil-family, #crownsil, #crownsil-me
const prodTabBtns = document.querySelectorAll('.prod-tab-btn');
if (prodTabBtns.length) {
 const setSelected = (btn, on) => { btn.classList.toggle('active', on); btn.setAttribute('aria-selected', on ? 'true' : 'false'); };
 const activateFamily = panel => {
  document.querySelectorAll('.prod-tab-panel').forEach(p => p.classList.toggle('active', p === panel));
  prodTabBtns.forEach(b => setSelected(b, 'tab-' + b.dataset.tab === panel.id));
 };
 const activateSub = panel => {
  const family = panel.closest('.prod-tab-panel');
  family.querySelectorAll('.sub-tab-panel').forEach(p => p.classList.toggle('active', p === panel));
  family.querySelectorAll('.sub-tab-btn').forEach(b => setSelected(b, 'tab-' + b.dataset.sub === panel.id));
  activateFamily(family);
 };
 // Returns true when the id names a family or sub-tab and it was opened
 const activateProdTab = id => {
  const el = document.getElementById('tab-' + id);
  if (!el) return false;
  if (el.classList.contains('sub-tab-panel')) activateSub(el);
  else if (el.classList.contains('prod-tab-panel')) activateFamily(el);
  else return false;
  return true;
 };
 const fromHash = smooth => {
  const id = location.hash.replace('#', '');
  if (!id || !activateProdTab(id)) return;
  // Sub-tab links land on that family's sub-tab bar; family links land on the main tab bar
  const panel = document.getElementById('tab-' + id);
  const target = panel.classList.contains('sub-tab-panel')
   ? panel.closest('.prod-tab-panel').querySelector('.sub-tabs')
   : document.getElementById('product-tabs');
  if (target) setTimeout(() => target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }), 0);
 };
 prodTabBtns.forEach(btn => btn.addEventListener('click', () => {
  activateProdTab(btn.dataset.tab);
  history.replaceState(null, '', '#' + btn.dataset.tab);
  markActiveNav();
 }));
 document.querySelectorAll('.sub-tab-btn').forEach(btn => btn.addEventListener('click', () => {
  activateProdTab(btn.dataset.sub);
  history.replaceState(null, '', '#' + btn.dataset.sub);
  markActiveNav();
 }));
 fromHash(false);
 window.addEventListener('hashchange', () => fromHash(true));
 // Same-page nav clicks with the hash already in the URL don't fire hashchange: handle them directly
 document.querySelectorAll('a[href^="chiral-columns.html#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href').split('#')[1];
  if (location.hash === '#' + id) { e.preventDefault(); fromHash(true); }
 }));
}

// Contact form anti-spam / validation
const contactForm = document.querySelector('form[data-contact-form]');
if (contactForm) {
 const startedAt = contactForm.querySelector('#form-started-at');
 const honeypot = contactForm.querySelector('#company-website');
 const messageField = contactForm.querySelector('#message');
 const emailField = contactForm.querySelector('#email');
 const nameFields = Array.from(contactForm.querySelectorAll('#fname, #lname'));
 const minFillTimeMs = 2500;

 if (startedAt) {
 startedAt.value = String(Date.now());
 }

 const isLikelySpam = () => {
 const started = parseInt(startedAt?.value || '0', 10);
 const filledTooFast = started && Date.now() - started < minFillTimeMs;
 const trapFilled = Boolean(honeypot?.value.trim());
 return trapFilled || filledTooFast;
 };

 const isValidEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

 contactForm.addEventListener('submit', e => {
 e.preventDefault();

 if (isLikelySpam()) {
 showToast('We could not verify this submission. Please wait a moment and try again.');
 return;
 }

 const invalidName = nameFields.some(field => {
 const value = field.value.trim();
 return value.length < 2 || value.length > 60;
 });

 if (!isValidEmail(emailField?.value.trim() || '')) {
 showToast('Please enter a valid email address.');
 emailField?.focus();
 return;
 }

 const message = messageField?.value.trim() || '';
 if (invalidName || message.length < 20) {
 showToast('Please complete all required fields with a bit more detail.');
 return;
 }

 showToast('Message sent! We\'ll be in touch within 1 business day.');
 contactForm.reset();
 if (startedAt) {
 startedAt.value = String(Date.now());
 }
 });
}

function showToast(msg) {
 const t = document.createElement('div');
 t.className = 'toast';
 t.textContent = msg;
 document.body.appendChild(t);
 requestAnimationFrame(() => t.classList.add('toast-show'));
 setTimeout(() => {
 t.classList.remove('toast-show');
 setTimeout(() => t.remove(), 400);
 }, 4000);
}


// Products page: chiral column guide tabs (Coated vs Immobilized / Stationary Phases / Cross-Reference)
(() => {
 const tabs = document.querySelectorAll('.guide-tab');
 if (!tabs.length) return;
 const show = id => {
  const panel = document.getElementById(id);
  if (!panel || !panel.classList.contains('guide-panel')) return false;
  document.querySelectorAll('.guide-panel').forEach(p => p.classList.toggle('active', p === panel));
  tabs.forEach(b => { const on = b.dataset.guide === id; b.classList.toggle('active', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
  return true;
 };
 tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.guide)));
 const fromHash = () => {
  const id = location.hash.replace('#', '');
  if (id && show(id)) setTimeout(() => document.querySelector('.guide-tabs').scrollIntoView({ block: 'start' }), 0);
 };
 fromHash();
 window.addEventListener('hashchange', fromHash);
})();
