/* IMAGETEXT — Intelligence Designed To Evolve
   Vanilla JS: stat count-up + mobile menu. No dependencies. */
(function () {
  'use strict';

  var reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Count-up stats ---------------- */

  var statEls = Array.prototype.slice.call(document.querySelectorAll('.stat'));
  var items = statEls.map(function (el, idx) {
    var num = el.querySelector('.stat-num');
    var suffixEl = el.querySelector('.stat-suffix');
    return {
      idx: idx,
      root: el,
      num: num,
      target: parseFloat(num.getAttribute('data-target')),
      decimals: parseInt(num.getAttribute('data-decimals') || '0', 10)
    };
  });

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function format(value, decimals) {
    return value.toFixed(decimals);
  }

  function setFinal(item) {
    item.num.textContent = format(item.target, item.decimals);
  }

  function animate(item) {
    var duration = 1500 + item.idx * 80; // 1500 + i*80 ms
    var offset = 480 + item.idx * 90; // start offset 480 + i*90 ms
    var start = null;

    function frame(now) {
      if (start === null) start = now;
      var elapsed = now - start;
      if (elapsed < offset) {
        requestAnimationFrame(frame);
        return;
      }
      var t = Math.min(1, (elapsed - offset) / duration);
      var value = easeOutCubic(t) * item.target;
      item.num.textContent = format(value, item.decimals);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        setFinal(item);
      }
    }

    requestAnimationFrame(frame);
  }

  if (reducedMotion) {
    items.forEach(setFinal);
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            for (var i = 0; i < items.length; i++) {
              if (items[i].root === el) {
                animate(items[i]);
                break;
              }
            }
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.25 }
    );
    items.forEach(function (it) {
      io.observe(it.root);
    });
  } else {
    items.forEach(animate);
  }

  /* ---------------- Mobile menu ---------------- */

  var burger = document.getElementById('burger');
  var overlay = document.getElementById('overlay');
  var menu = document.getElementById('mobile-menu');
  var menuLinks = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var OPEN_CLASS = 'menu-open';

  function openMenu() {
    overlay.hidden = false;
    menu.hidden = false;
    document.body.classList.add(OPEN_CLASS);
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
  }

  function closeMenu() {
    overlay.hidden = true;
    menu.hidden = true;
    document.body.classList.remove(OPEN_CLASS);
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Menu');
  }

  function toggleMenu() {
    if (menu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  }

  burger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);
  menuLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 720) closeMenu();
  });
})();