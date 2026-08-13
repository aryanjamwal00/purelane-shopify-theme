/**
 * Purelane sections — shared behaviour.
 * Loaded once (defer). Every piece guards for missing markup so sections
 * can be added, removed or reordered in the theme editor without erroring.
 */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.remove('no-js');

  /* ---------- reveal-on-scroll ---------- */
  function initReveal(root) {
    var revs = root.querySelectorAll('.pl-rv');
    if (!revs.length) return;
    if ('IntersectionObserver' in window && !reduce) {
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('pl-in');
            ro.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
      revs.forEach(function (el) { ro.observe(el); });
    } else {
      revs.forEach(function (el) { el.classList.add('pl-in'); });
    }
  }

  /* ---------- hero product stage: cycles through blocks ---------- */
  function initHeroStage(root) {
    var stage = root.querySelector('[data-pl-hstage]');
    if (!stage) return;
    var slides = [].slice.call(stage.querySelectorAll('.pl-hslide'));
    var dots = [].slice.call(root.querySelectorAll('[data-pl-hdots] button'));
    if (slides.length < 2) return; // nothing to cycle
    var i = 0, timer = null;

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) { s.classList.toggle('pl-on', idx === i); });
      dots.forEach(function (d, idx) { d.classList.toggle('pl-on', idx === i); });
    }
    function play() { if (!timer && !reduce) timer = setInterval(function () { go(i + 1); }, 3800); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { stop(); go(idx); play(); });
    });
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', play);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? play() : stop(); });
      }, { threshold: 0.2 }).observe(stage);
    } else {
      go(0);
    }
  }

  /* ---------- reviews marquee: duplicate track for seamless loop ---------- */
  function initMarquee(root) {
    var rail = root.querySelector('[data-pl-marquee]');
    if (!rail) return;
    var track = rail.querySelector('.pl-revtrack');
    if (!track || track.dataset.plCloned) return;
    if (reduce) return; // keep single, static track for reduced motion
    // duplicate children once so the 0%->-50% loop is seamless
    var clone = track.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.parentNode.appendChild(clone);
    track.classList.add('pl-marquee');
    clone.classList.add('pl-marquee');
    track.dataset.plCloned = 'true';
    clone.dataset.plCloned = 'true';
  }

  function initAll(root) {
    initReveal(root);
    initHeroStage(root);
    initMarquee(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initAll(document); });
  } else {
    initAll(document);
  }

  // Re-init a section when it's re-rendered by the theme editor.
  document.addEventListener('shopify:section:load', function (e) { initAll(e.target); });
})();
