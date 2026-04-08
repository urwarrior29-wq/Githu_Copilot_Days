// Optional: Add interactive glow effect on hover
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 0 40px #0ff';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '0 0 20px #0ff';
  });
});
