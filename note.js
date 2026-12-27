// Marks the part of a long note you are reading in the list beside it.
(() => {
  const links = [...document.querySelectorAll('.toc a')];
  const parts = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  if (!links.length || parts.includes(null)) return;
  let last;
  const mark = () => {
    const line = innerHeight * 0.35;
    const now = parts.filter((h) => h.getBoundingClientRect().top < line).length - 1;
    if (now === last) return;
    last = now;
    links.forEach((a, i) => (i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
})();
