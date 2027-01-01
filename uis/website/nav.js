const navToggle = document.querySelector('[data-nav-toggle]');
const navigation = document.getElementById('primary-navigation');

if (navToggle && navigation) {
  const desktop = window.matchMedia('(min-width: 1024px)');

  function setMenu(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('hidden', !desktop.matches && !open);
  }

  function updateLayout() {
    navToggle.hidden = desktop.matches;
    setMenu(false);
  }

  navToggle.addEventListener('click', () => {
    setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      navToggle.focus();
    }
  });

  desktop.addEventListener('change', updateLayout);
  updateLayout();
}