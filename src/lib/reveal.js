// Fades/slides content in as it scrolls into view.
const SEL = 'main>.wrap>*, main>.sec>.wrap>*, .grid>*, .three>*, .sum>*, .two>*';

export function initReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll(SEL).forEach((el, i) => {
    if (el.classList.contains('hero')) return;
    const sibs = el.parentElement ? [...el.parentElement.children].indexOf(el) : i;
    el.style.setProperty('--i', sibs % 4);
    el.classList.add('rv');
    io.observe(el);
  });
  return () => io.disconnect();
}
