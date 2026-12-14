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

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  initHeroVideo(reduceMotion);
  initCardClips(reduceMotion);

  var year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});

// Homepage hero: tall clip on phones, pause button, no motion for reduced-motion users.
function initHeroVideo(reduceMotion) {
  var video = document.querySelector('.hero-video, .hero-bg-video');
  var btn = document.querySelector('.video-toggle');
  if (!video) return;
  if (window.matchMedia('(max-width: 700px)').matches && video.dataset.tallSrc) {
    video.poster = video.dataset.tallPoster;
    video.src = video.dataset.tallSrc;
  }
  var setPaused = function (paused) {
    if (paused) {
      video.pause();
    } else {
      var p = video.play();
      if (p && p.catch) p.catch(function () { setPaused(true); });
    }
    if (btn) {
      btn.textContent = paused ? 'Play background video' : 'Pause background video';
      btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }
  };
  setPaused(reduceMotion);
  if (btn) {
    btn.addEventListener('click', function () { setPaused(!video.paused); });
  }
}

// Class card clips load and play only while on screen; posters stay for reduced motion or no JS.
function initCardClips(reduceMotion) {
  var clips = document.querySelectorAll('.class-card video');
  if (!clips.length || reduceMotion || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { rootMargin: '200px' });
  clips.forEach(function (v) { io.observe(v); });
}
