import React from 'react';
import { createRoot } from 'react-dom/client';
import { html } from './lib/html.js';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(html`<${React.StrictMode}><${App} /><//>`);

// Loading screen: wait for the page (hero + fonts + images) and a short minimum so it never just flashes.
(() => {
  const el = document.getElementById('loader');
  const root = document.documentElement;
  if (!el) { root.classList.remove('loading'); return; }
  const MIN = 1100, MAX = 6000, t0 = performance.now();
  let hidden = false;
  const hide = () => {
    if (hidden) return; hidden = true;
    el.classList.add('done');
    root.classList.remove('loading'); // resumes the page's entrance animations
    setTimeout(() => el.remove(), 800);
  };
  const ready = () => setTimeout(hide, Math.max(0, MIN - (performance.now() - t0)));
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
  // React inserts the hero <img> after the window 'load' event, so wait for it explicitly
  const heroImg = new Promise((res) => {
    let n = 0;
    const check = () => {
      const img = document.querySelector('main .hero-bg') || document.querySelector('main img');
      if (!img) { if (++n < 20) return setTimeout(check, 50); return res(); }
      if (img.complete) return res();
      img.addEventListener('load', res, { once: true });
      img.addEventListener('error', res, { once: true });
    };
    check();
  });
  Promise.all([loaded, fonts, heroImg]).then(ready);
  setTimeout(hide, MAX); // failsafe: never trap the visitor behind a slow image or font request
})();
