const menu = document.querySelector('.portfolio-mobile-menu, .home-mobile-menu');

if (menu) {
  const summary = menu.querySelector('summary');

  menu.addEventListener('click', event => {
    if (event.target.closest('nav a')) menu.open = false;
  });

  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });

  menu.addEventListener('focusout', event => {
    if (!menu.contains(event.relatedTarget)) menu.open = false;
  });

  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
}
