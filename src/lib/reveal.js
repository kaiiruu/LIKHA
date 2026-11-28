// Fades/slides content in as it scrolls into view.
// Containers whose children reveal individually are skipped: on phones a tall
// grid can never reach a 10% visible ratio, so it (and its cards) stayed invisible.
const SEL = 'main>.wrap>*, main>.sec>.wrap>*, .grid>*, .three>*, .sum>*, .two>*';
const SKIP = '.hero, .grid, .three, .sum, .two';

export function initReveal() {
  if (!('IntersectionObserver' in window)) return () => {};
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -4% 0px' });
  document.querySelectorAll(SEL).forEach((el, i) => {
    if (el.matches(SKIP)) return;
    const r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) { // already on screen at load: no flash of hidden content
      el.style.setProperty('--i', (el.parentElement ? [...el.parentElement.children].indexOf(el) : i) % 4);
      el.classList.add('rv', 'in');
      return;
    }
    const sibs = el.parentElement ? [...el.parentElement.children].indexOf(el) : i;
    el.style.setProperty('--i', sibs % 4);
    el.classList.add('rv');
    io.observe(el);
  });
  return () => io.disconnect();
}
