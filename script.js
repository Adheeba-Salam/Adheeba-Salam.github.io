const nav = document.querySelector('.nav-wrap');
let last = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.style.boxShadow = y > 8 ? '0 10px 35px rgba(0,0,0,.18)' : 'none';
  last = y;
}, { passive: true });

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => document.activeElement?.blur());
});
