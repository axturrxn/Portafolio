/* =========================================
   TURRXN — LIGHTBOX DE PROCESO
   Amplía las imágenes de #workshop .timeline-step.
   Teclado: Escape cierra · ← → navegan. Móvil: swipe.
========================================= */

(() => {
  'use strict';

  const lightbox = document.getElementById('process-lightbox');
  if (!lightbox) return;

  const enlarged    = document.getElementById('process-lightbox-image');
  const caption     = document.getElementById('process-lightbox-caption');
  const closeButton = lightbox.querySelector('.process-lightbox__close');
  const prevButton  = lightbox.querySelector('.process-lightbox__prev');
  const nextButton  = lightbox.querySelector('.process-lightbox__next');
  const counter     = lightbox.querySelector('.process-lightbox__counter');
  const steps       = [...document.querySelectorAll('#workshop .timeline-step')];

  let currentIndex = 0;
  let lastFocused  = null;

  const pad = n => String(n).padStart(2, '0');

  function showImage(index) {
    currentIndex = (index + steps.length) % steps.length;

    const link  = steps[currentIndex];
    const thumb = link.querySelector('img');
    const text  = link.dataset.caption || thumb.alt || '';

    enlarged.src = link.href;
    enlarged.alt = thumb.alt || text;
    caption.textContent = text;
    counter.textContent = `${pad(currentIndex + 1)} / ${pad(steps.length)}`;

    prevButton.disabled = nextButton.disabled = steps.length <= 1;
  }

  function openLightbox(link) {
    lastFocused = link;
    showImage(steps.indexOf(link));
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    enlarged.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  steps.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      openLightbox(link);
    });
  });

  prevButton.addEventListener('click', () => showImage(currentIndex - 1));
  nextButton.addEventListener('click', () => showImage(currentIndex + 1));
  closeButton.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', event => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape')     closeLightbox();
    if (event.key === 'ArrowLeft')  showImage(currentIndex - 1);
    if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  });

  // Swipe en móvil
  let touchStartX = 0;

  enlarged.addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  enlarged.addEventListener('touchend', event => {
    const diff = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) < 50) return;
    showImage(currentIndex + (diff > 0 ? -1 : 1));
  }, { passive: true });
})();
