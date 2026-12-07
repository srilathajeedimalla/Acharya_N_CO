// Dither canvas background helper (no-op fallback if canvas not present)
(() => {
  const canvases = document.querySelectorAll('[data-dither-canvas]');
  if (!canvases.length) return;
})();
