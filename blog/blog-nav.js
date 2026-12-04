const header = document.querySelector('.site-header');
const toggle = header.querySelector('.blog-nav-toggle');
const menu = header.querySelector('#blog-menu');
const languages = header.querySelector('.blog-languages');
const compact = matchMedia('(max-width: 860px)');

function setMenuOpen(open) {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.closeLabel : toggle.dataset.openLabel);
}

toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    if (open) languages.open = false;
    setMenuOpen(open);
});
menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuOpen(false);
});
languages.addEventListener('toggle', () => {
    if (languages.open) setMenuOpen(false);
});
document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenuOpen(false);
    if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (languages.open) {
        languages.open = false;
        languages.querySelector('summary').focus();
    } else if (header.classList.contains('menu-open')) {
        setMenuOpen(false);
        toggle.focus();
    }
});
compact.addEventListener('change', () => setMenuOpen(false));

function updateNavShadow() {
    header.classList.toggle('nav-scrolled', scrollY > 12);
}

header.classList.add('menu-ready');
updateNavShadow();
window.addEventListener('scroll', updateNavShadow, { passive: true });
