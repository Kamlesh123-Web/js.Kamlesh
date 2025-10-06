// Parallax paths + simple hover tilt
(function () {
  const root = document.documentElement;
  const curves = document.querySelectorAll('.curve');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const max = 600; // px
    const progress = clamp(y / max, 0, 1);

    curves.forEach((path, i) => {
      const offset = (i + 1) * 10; // small stagger
      path.style.transform = `translateY(${progress * offset}px)`;
      path.style.opacity = String(0.7 - progress * 0.3);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Interactive tilt on hover (desktop only)
  const cards = document.querySelectorAll('.card');
  cards.forEach((card) => {
    let raf = 0;
    function handleMove(e) {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / rect.width;
        const dy = (e.clientY - cy) / rect.height;
        const tiltX = clamp(dy * -6, -6, 6);
        const tiltY = clamp(dx *  6, -6, 6);
        card.style.transform += ` rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      });
    }
    function reset() {
      card.style.transform = `rotate(var(--tilt, 0deg))`;
    }
    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', reset);
    // Initialize
    reset();
  });
})();
