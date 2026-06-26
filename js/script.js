const btn = document.getElementById('backToTop');
const nav = document.getElementById('mainNav');

// animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// scroll
window.addEventListener('scroll', () => {
  if (btn) btn.classList.toggle('show', window.scrollY > 400);
  if (nav) nav.style.padding = window.scrollY > 50 ? '0.3rem 0' : '';
});

// click
if (btn) {
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}