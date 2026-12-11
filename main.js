(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* barra de navegação: clara depois da abertura */
const nav = $('#nav'), darks = $$('main > .dark, footer.dark');
function navTheme() {
  if (!nav) return;
  const y = nav.offsetHeight / 2;
  const overDark = darks.some(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
  nav.classList.toggle('is-light', !overDark);
  nav.classList.toggle('is-solid', overDark && window.scrollY > 40);
}
window.addEventListener('scroll', navTheme, { passive: true });
window.addEventListener('resize', navTheme);
navTheme();

/* entrada suave das seções */
const items = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  items.forEach(el => {
    const sibs = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
    const i = sibs.indexOf(el);
    if (sibs.length > 1 && el.parentElement.matches('.cards,.steps,.feat,.split')) el.style.setProperty('--d', Math.min(i % 4, 3) * 0.08 + 's');
    io.observe(el);
  });
} else items.forEach(el => el.classList.add('is-in'));

/* etapas do exemplo */
const tabs = $$('.tab');
function select(tab, focus) {
  tabs.forEach(t => {
    const on = t === tab, panel = document.getElementById(t.getAttribute('aria-controls'));
    t.setAttribute('aria-selected', on ? 'true' : 'false');
    t.tabIndex = on ? 0 : -1;
    if (panel) { panel.hidden = !on; panel.classList.toggle('is-active', on); }
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab, false));
  tab.addEventListener('keydown', e => {
    const dir = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    select(tabs[(i + dir + tabs.length) % tabs.length], true);
  });
});

const year = $('[data-year]');
if (year) year.textContent = new Date().getFullYear();
// conhecimentos: carrossel contínuo (4 cópias, anda 25% e recomeça)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  $$('.marquee').forEach(m => {
    const track = m.querySelector('.marquee__track');
    const base = Array.from(track.children);
    for (let i = 0; i < 3; i++) base.forEach(el => {
      const c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    });
    m.classList.add('is-on');
  });
}

window.__sw = true;
})();
