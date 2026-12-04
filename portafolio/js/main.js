
(() => {
  'use strict';

  const nav = document.getElementById('nav');
  const progressBar = document.querySelector('.scroll-progress');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-links');
  const hasIO = 'IntersectionObserver' in window;

  let ticking = false;

  /* ---------- Scroll / nav / progreso ---------- */

  function updateScroll() {
    const y = window.scrollY;

    if (nav) {
      nav.classList.toggle('scrolled', y > 20);
    }

    if (progressBar) {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = max > 0
        ? Math.min(Math.max(y / max, 0), 1)
        : 0;

      progressBar.style.setProperty(
        '--progress',
        progress.toFixed(4)
      );
    }

    ticking = false;
  }

  function requestScrollUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }

  window.addEventListener(
    'scroll',
    requestScrollUpdate,
    { passive: true }
  );

  window.addEventListener('resize', requestScrollUpdate);

  updateScroll();


  /* ---------- Reveal on scroll ---------- */

  const revealElements = document.querySelectorAll('.reveal');

  if (!hasIO) {
    revealElements.forEach(element => {
      element.classList.add('in');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  }


  /* ---------- Active navigation ---------- */

  const navLinks = [
    ...document.querySelectorAll('.nav-links a[href^="#"]')
  ];

  const linkById = new Map(
    navLinks.map(link => [
      link.getAttribute('href').slice(1),
      link
    ])
  );

  const observedSections = [
    ...linkById.keys()
  ]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function setActiveSection(id) {
    linkById.forEach((link, key) => {
      const active = key === id;

      link.classList.toggle('is-active', active);

      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (hasIO && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5]
      }
    );

    observedSections.forEach(section => {
      sectionObserver.observe(section);
    });
  }


  /* ---------- Mobile navigation ---------- */

  if (toggle && menu) {
    const desktopQuery = window.matchMedia(
      '(min-width: 721px)'
    );

    const focusableContent = [
      ...document.querySelectorAll('main, footer')
    ];

    function setMenuOpen(open, restoreFocus = false) {
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);

      toggle.setAttribute(
        'aria-expanded',
        String(open)
      );

      focusableContent.forEach(element => {
        element.inert = open;
      });

      if (!open && restoreFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    menu.addEventListener('click', event => {
      if (event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', event => {
      if (
        event.key === 'Escape' &&
        menu.classList.contains('is-open')
      ) {
        setMenuOpen(false, true);
      }
    });

    desktopQuery.addEventListener('change', event => {
      if (event.matches) {
        setMenuOpen(false);
      }
    });
  }

})();
