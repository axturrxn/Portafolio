
/* =========================================
   TURRXN — HERO INTERACTION
========================================= */

(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  const model = document.querySelector('.hero-model');
  const cameraReadout = document.getElementById('camera-readout');

  if (!hero || !model) return;

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  /* ---------- Modelo: estado de carga ---------- */

  model.addEventListener('load', () => {
    model.classList.add('model-loaded');
  });

  model.addEventListener('error', () => {
    model.classList.add('model-error');
    console.warn('[TURRXN] No se pudo cargar el modelo 3D del hero.');
  });


  /* ---------- Indicador de cámara ---------- */

  let mouseX = 0;
  let mouseY = 0;
  let rafId = null;

  function updateReadout() {
    if (!cameraReadout) {
      rafId = null;
      return;
    }

    const azimuth = Math.round(mouseX * 360);
    const elevation = Math.round(90 - mouseY * 180);

    cameraReadout.textContent =
      `AZ ${azimuth}° · EL ${elevation}°`;

    rafId = null;
  }

  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;

    const rect = hero.getBoundingClientRect();

    mouseX = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width)
    );

    mouseY = Math.min(
      1,
      Math.max(0, (event.clientY - rect.top) / rect.height)
    );

    if (!rafId) {
      rafId = requestAnimationFrame(updateReadout);
    }
  }, { passive: true });


  /* ---------- Entrada del objeto ---------- */

  if (!reducedMotion.matches) {
    model.style.opacity = '0';
    model.style.transform = 'translateY(18px) scale(0.98)';
    model.style.transition =
      'opacity 900ms ease, transform 1000ms cubic-bezier(.2,.7,.2,1)';

    function revealModel() {
      model.style.opacity = '1';
      model.style.transform = 'translateY(0) scale(1)';
    }

    if (model.loaded) {
      requestAnimationFrame(revealModel);
    } else {
      model.addEventListener('load', revealModel, { once: true });
    }
  } else {
    model.style.opacity = '1';
    model.style.transform = 'none';
  }


  /* ---------- Estado de interacción ---------- */

  model.addEventListener('pointerdown', () => {
    model.classList.add('model-interacting');
  });

  window.addEventListener('pointerup', () => {
    model.classList.remove('model-interacting');
  });

  window.addEventListener('pointercancel', () => {
    model.classList.remove('model-interacting');
  });

})();
