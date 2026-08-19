// Subtle parallax on the cluster, echoing atomic displacement in a
// potential-energy-surface search — the site owner's own thesis subject.
(function () {
  const cluster = document.getElementById('cluster');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !cluster || !window.matchMedia('(hover: hover)').matches) return;

  let raf = null;
  window.addEventListener('mousemove', (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      cluster.style.transform = `translate(${x}px, ${y}px)`;
      raf = null;
    });
  });
})();

// Keyboard nicety: left/right arrow moves focus between the two language panels.
document.querySelectorAll('.panel').forEach((el, i, arr) => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      arr[(i + 1) % arr.length].focus();
    }
  });
});
