(() => {
  const openButton = document.getElementById('menuOpen');
  const closeButton = document.getElementById('menuClose');
  const menu = document.getElementById('mobileMenu');
  const menuPanel = menu.querySelector('.mobile-menu-panel');
  const menuLinks = menu.querySelectorAll('.mobile-nav a');
  let lastFocused = null;

  function openMenu() {
    lastFocused = document.activeElement;
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
    openButton.setAttribute('aria-expanded', 'true');
    closeButton.focus();
  }
  function closeMenu() {
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    openButton.setAttribute('aria-expanded', 'false');
    if (lastFocused) lastFocused.focus();
  }
  openButton.addEventListener('click', openMenu);
  closeButton.addEventListener('click', closeMenu);
  menu.addEventListener('click', event => {
    if (event.target === menu) closeMenu();
  });
  menuLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) closeMenu();
    if (event.key === 'Tab' && menu.classList.contains('open')) {
      const focusables = [closeButton, ...menuLinks];
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });

  const filterButtons = document.querySelectorAll('.filter-button');
  const moduleCards = document.querySelectorAll('.module-card');
  const emptyMessage = document.getElementById('filterEmpty');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let visibleCount = 0;
      moduleCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visibleCount++;
      });
      emptyMessage.hidden = visibleCount !== 0;
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
        });
      });
    }, {rootMargin: '-35% 0px -55% 0px'});
    sections.forEach(section => observer.observe(section));
  }
})();