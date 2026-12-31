(() => {
  'use strict';

  const navbar = document.getElementById('navbar');
  const track  = navbar.querySelector('.navbar__track');
  const pill   = navbar.querySelector('.navbar__pill');
  const links  = Array.from(navbar.querySelectorAll('.navbar__link'));
  const mlinks = Array.from(navbar.querySelectorAll('.navbar__mlink'));
  const langs  = navbar.querySelectorAll('.lang');
  const burger = navbar.querySelector('.navbar__burger');
  const drawer = navbar.querySelector('.navbar__drawer');
  const STORAGE_KEY = 'shwehtee-lang';

  /* ---------- sliding pill ---------- */
  let hovered = null;

  function movePill() {
    if (!hovered) return;
    pill.style.width = hovered.offsetWidth + 'px';
    pill.style.transform = 'translate3d(' + hovered.offsetLeft + 'px, -50%, 0)';
    pill.classList.add('is-visible');
  }

  links.forEach(link => {
    ['mouseenter', 'focus'].forEach(type => link.addEventListener(type, () => {
      hovered = link;
      movePill();
    }));
  });

  function hidePill() {
    hovered = null;
    pill.classList.remove('is-visible');
  }
  track.addEventListener('mouseleave', hidePill);
  track.addEventListener('focusout', e => { if (!track.contains(e.relatedTarget)) hidePill(); });
  window.addEventListener('resize', movePill);

  /* ---------- current page ---------- */
  function setActive(index) {
    [links, mlinks].forEach(list =>
      list.forEach((el, i) => el.classList.toggle('is-active', i === index)));
  }

  [links, mlinks].forEach(list => list.forEach((link, i) => {
    link.addEventListener('click', e => {
      if (link.getAttribute('href') === '#') e.preventDefault(); // no page yet
      setActive(i);
      setMenu(false);
    });
  }));

  const file = location.pathname.split('/').pop();
  links.forEach((link, i) => {
    if (link.getAttribute('href') === file) setActive(i);
  });

  /* ---------- phone menu ---------- */
  function setMenu(open) {
    drawer.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', () => setMenu(!drawer.classList.contains('is-open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (!navbar.contains(e.target)) setMenu(false); });

  /* ---------- EN / MM ---------- */
  function setLanguage(lang) {
    document.documentElement.lang = lang === 'MM' ? 'my' : 'en';
    langs.forEach(box => box.setAttribute('data-lang', lang));
    langs.forEach(box => box.querySelectorAll('.lang__btn').forEach(btn =>
      btn.setAttribute('aria-pressed', String(btn.dataset.value === lang))));
    document.querySelectorAll('[data-en][data-mm]').forEach(el => {
      el.textContent = lang === 'MM' ? el.dataset.mm : el.dataset.en;
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    requestAnimationFrame(movePill);
  }

  langs.forEach(box => box.addEventListener('click', e => {
    const btn = e.target.closest('.lang__btn');
    if (btn) setLanguage(btn.dataset.value);
  }));

  let saved = 'EN';
  try { if (localStorage.getItem(STORAGE_KEY) === 'MM') saved = 'MM'; } catch (_) {}
  setLanguage(saved);
})();