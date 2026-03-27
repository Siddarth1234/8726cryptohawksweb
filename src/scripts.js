// Simple interaction: scroll behavior and fast intro
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        event.preventDefault();
        document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
