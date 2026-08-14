const btn = document.querySelector('[data-menu-button]');
const menu = document.querySelector('[data-mobile-menu]');
if (btn && menu) {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('hidden');
  });
}
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());