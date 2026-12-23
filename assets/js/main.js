(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      root.classList.add('reveal-on');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ---------- Image lightbox ---------- */
  var dialog = document.getElementById('lightbox');
  var triggers = document.querySelectorAll('.zoom-trigger');

  if (dialog && dialogImgOk(dialog) && typeof dialog.showModal === 'function') {
    var lightboxImg = dialog.querySelector('.lightbox-img');
    var closeBtn = dialog.querySelector('.lightbox-close');

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-zoom');
        var source = btn.querySelector('img');
        if (!src) return;
        lightboxImg.src = src;
        lightboxImg.alt = source ? source.alt : '';
        dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () { dialog.close(); });
    }
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target === lightboxImg) {
        dialog.close();
      }
    });
    dialog.addEventListener('close', function () {
      lightboxImg.src = '';
    });
  } else {
    triggers.forEach(function (btn) {
      btn.disabled = true;
      btn.style.cursor = 'default';
      var hint = btn.querySelector('.zoom-hint');
      if (hint) hint.style.display = 'none';
    });
  }

  function dialogImgOk(el) {
    return !!el.querySelector('.lightbox-img');
  }
})();
