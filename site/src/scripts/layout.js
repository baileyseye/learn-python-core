/*
 * Навигация и вспомогательные панели.
 *
 * Левое меню на всех ширинах работает как выдвижной ящик. Здесь доделываем
 * то, чего нет в штатном поведении Starlight: закрытие по клику на затемнение
 * и по ссылке внутри меню, а также компактное оглавление справа.
 */

const menuToggle = document.querySelector('starlight-menu-button');

function closeSidebar() {
  if (!menuToggle || menuToggle.getAttribute('aria-expanded') !== 'true') return;

  if (typeof menuToggle.setExpanded === 'function') {
    menuToggle.setExpanded(false);
  } else {
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.removeAttribute('data-mobile-menu-expanded');
  }
}

if (menuToggle) {
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (menuToggle.contains(target) || target.closest('#starlight__sidebar')) return;
    closeSidebar();
  });

  document.querySelectorAll('#starlight__sidebar a').forEach((link) => {
    link.addEventListener('click', closeSidebar);
  });
}

document.querySelectorAll('[data-toc-dock]').forEach((dock) => {
  dock.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => dock.removeAttribute('open'));
  });
});

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  document.querySelectorAll('[data-toc-dock][open]').forEach((dock) => {
    if (!dock.contains(target)) dock.removeAttribute('open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  document.querySelectorAll('[data-toc-dock][open]').forEach((dock) => {
    dock.removeAttribute('open');
  });
});
