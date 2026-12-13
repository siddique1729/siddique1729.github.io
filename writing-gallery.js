(() => {
  document.querySelectorAll('.calligraphy-flip').forEach(button => {
    const toggle = () => {
      const open = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(open));
      button.setAttribute('aria-label', `${open ? 'Return to' : 'Reveal meaning of'} artwork ${button.dataset.piece}`);
      button.querySelector('.calligraphy-front').setAttribute('aria-hidden', String(open));
      button.querySelector('.calligraphy-back').setAttribute('aria-hidden', String(!open));
      button.closest('figure').querySelector('.flip-caption').textContent = open ? 'Return to artwork ↶' : 'Reveal meaning ↻';
    };
    button.addEventListener('click', toggle);
    button.addEventListener('keydown', event => {
      if (event.key === 'Escape' && button.getAttribute('aria-pressed') === 'true') { event.preventDefault(); toggle(); }
    });
  });
  document.querySelectorAll('.literary-cover img').forEach(img => {
    const fallback = () => { img.style.display = 'none'; };
    img.addEventListener('error', fallback);
    if (img.complete && img.naturalWidth === 0) fallback();
  });
})();
