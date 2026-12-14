document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  var video = document.querySelector('.hero-bg-video');
  var videoBtn = document.querySelector('.video-toggle');
  if (video && videoBtn) {
    var setPaused = function (paused) {
      if (paused) { video.pause(); } else { video.play(); }
      videoBtn.textContent = paused ? 'Play background video' : 'Pause background video';
      videoBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPaused(true);
    }
    videoBtn.addEventListener('click', function () {
      setPaused(!video.paused);
    });
  }

  var year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
