
/* =========================================
   TURRXN — HERO ROLE CYCLE
========================================= */

(() => {
  'use strict';

  const roleElement = document.getElementById('role-word');
  if (!roleElement) return;

  const roles = [
    'Modelador 3D',
    'Diseñador digital',
    'Artista 3D',
    'Creativo digital'
  ];

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  if (reducedMotion.matches) return;

  let currentIndex = 0;
  let intervalId = null;
  let timeoutId = null;

  roleElement.style.transition =
    'opacity 250ms ease, transform 250ms ease';

  function changeRole() {
    if (document.hidden) return;

    roleElement.style.opacity = '0';
    roleElement.style.transform = 'translateY(5px)';

    timeoutId = window.setTimeout(() => {
      currentIndex = (currentIndex + 1) % roles.length;

      roleElement.textContent = roles[currentIndex];

      roleElement.style.opacity = '1';
      roleElement.style.transform = 'translateY(0)';
    }, 250);
  }

  function startCycle() {
    if (intervalId || document.hidden) return;

    intervalId = window.setInterval(changeRole, 3000);
  }

  function stopCycle() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }

    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopCycle();
    } else {
      startCycle();
    }
  });

  startCycle();

})();
