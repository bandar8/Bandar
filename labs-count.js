/* عداد موحد لمعرض المختبرات — يعتمد على المصدر المركزي labs-data.js. */
(function () {
  const total = Array.isArray(window.BANDAR_LABS) ? window.BANDAR_LABS.length : 0;
  if (!total) return;

  document.querySelectorAll('.lab-suite-count').forEach((counter) => {
    const match = String(counter.textContent || '').match(/^\s*(\d+)/);
    if (!match) return;
    counter.textContent = `${match[1]} / ${total}`;
    counter.setAttribute('aria-label', `المختبر ${match[1]} من ${total}`);
  });
})();
