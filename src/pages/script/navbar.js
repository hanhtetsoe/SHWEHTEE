
(() => {
  'use strict';


  const translations = {
    en: {
      brandSub:  'PRINTING',
      home:      'Home',
      history:   'History',
      services:  'Services',
      contact:   'Contact',
      contactUs: 'Contact Us',
    },
    mm: {
      brandSub:  'ပုံနှိပ်တိုက်',
      home:      'ပင်မစာမျက်နှာ',
      history:   'သမိုင်း',
      services:  'ဝန်ဆောင်မှုများ',
      contact:   'ဆက်သွယ်ရန်',
      contactUs: 'ဆက်သွယ်ပါ',
    },
  };

  const STORAGE_KEY = 'shwehtee-lang';


  const langBtn  = document.getElementById('langToggle');
  const langOpts = langBtn.querySelectorAll('.lang__opt');
  const burger   = document.getElementById('burger');
  const menu     = document.getElementById('menu');
  const links    = document.querySelectorAll('.menu__link');


  const state = { lang: 'en' };


  function render() {
    const dict = translations[state.lang];

    document.documentElement.lang = state.lang === 'mm' ? 'my' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const text = dict[el.dataset.i18n];
      if (text) el.textContent = text;
    });

    langOpts.forEach(opt => opt.classList.toggle('is-active', opt.dataset.lang === state.lang));
    langBtn.setAttribute('aria-pressed', String(state.lang === 'mm'));
    langBtn.setAttribute('aria-label',
      state.lang === 'en' ? 'Switch language to Myanmar' : 'Switch language to English');
  }

  function setLang(lang) {
    state.lang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    render();
  }

  langBtn.addEventListener('click', () => setLang(state.lang === 'en' ? 'mm' : 'en'));


  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  }

  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));

  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => {
    if (!e.target.closest('#navbar')) setMenu(false);
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', () => setMenu(false));

 
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault(); // no sections exist yet
      links.forEach(l => { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
      setMenu(false);
    });
  });


  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) state.lang = saved;
  } catch (_) {}
  render();
})();
