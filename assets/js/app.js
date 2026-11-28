/**
 * Krushnarajsinh Chudasama — Portfolio interactions
 * Zero dependencies. Progressive enhancement throughout.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var body = document.body;

  /* ------------------------------------------------------------------ */
  /* Toast                                                               */
  /* ------------------------------------------------------------------ */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  /* ------------------------------------------------------------------ */
  /* Copy email                                                          */
  /* ------------------------------------------------------------------ */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  document.querySelectorAll('.copy-email').forEach(function (button) {
    button.addEventListener('click', function () {
      var email = button.getAttribute('data-email') || 'krushuchudasama03@gmail.com';
      copyText(email).then(
        function () { toast('Copied ' + email); },
        function () { toast('Email: ' + email); }
      );
    });
  });

  /* ------------------------------------------------------------------ */
  /* Custom cursor                                                       */
  /* ------------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    var dot = document.getElementById('cursor-dot');
    var ring = document.getElementById('cursor-ring');
    var label = document.getElementById('cursor-label');
    var mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    var ringPos = { x: mouse.x, y: mouse.y };
    var cursorActive = false;

    window.addEventListener('mousemove', function (event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!cursorActive) {
        cursorActive = true;
        body.classList.add('has-cursor');
      }
      if (dot) dot.style.transform = 'translate3d(' + mouse.x + 'px,' + mouse.y + 'px,0)';
    }, { passive: true });

    window.addEventListener('mouseleave', function () {
      body.classList.remove('has-cursor');
      cursorActive = false;
    });

    (function loop() {
      ringPos.x += (mouse.x - ringPos.x) * 0.16;
      ringPos.y += (mouse.y - ringPos.y) * 0.16;
      if (ring) ring.style.transform = 'translate3d(' + ringPos.x + 'px,' + ringPos.y + 'px,0)';
      window.requestAnimationFrame(loop);
    })();

    var hoverSelector = 'a, button, [data-cursor], input, .pcard, .system-card, .honor-card';
    document.querySelectorAll(hoverSelector).forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        body.classList.add('cursor-hover');
        var text = el.getAttribute('data-cursor');
        if (label) label.textContent = text || '';
      });
      el.addEventListener('mouseleave', function () {
        body.classList.remove('cursor-hover');
        if (label) label.textContent = '';
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Magnetic buttons                                                    */
  /* ------------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = 7;
      el.addEventListener('mousemove', function (event) {
        var rect = el.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2;
        var y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;
        el.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Header, scroll progress & section spy                               */
  /* ------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  var progressBar = document.getElementById('scroll-progress-bar');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-spy]'));
  var spySections = navLinks.map(function (link) {
    return document.getElementById(link.getAttribute('data-spy'));
  });

  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle('is-scrolled', scrollY > 16);
    if (progressBar && max > 0) {
      progressBar.style.width = Math.min(100, Math.max(0, (scrollY / max) * 100)) + '%';
    }

    var activeIndex = -1;
    var probe = window.innerHeight * 0.34;
    spySections.forEach(function (section, index) {
      if (!section) return;
      var rect = section.getBoundingClientRect();
      if (rect.top <= probe && rect.bottom >= probe) activeIndex = index;
    });

    navLinks.forEach(function (link, index) {
      link.classList.toggle('is-active', index === activeIndex);
    });
  }

  var scrollQueued = false;
  function queueScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      scrollQueued = false;
      onScroll();
    });
  }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll);
  onScroll();

  /* ------------------------------------------------------------------ */
  /* Mobile navigation                                                   */
  /* ------------------------------------------------------------------ */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    if (mobileNav) mobileNav.setAttribute('aria-hidden', String(!open));
    body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      setMenu(!body.classList.contains('menu-open'));
    });
  }
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && body.classList.contains('menu-open')) setMenu(false);
  });

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll + number counters                                  */
  /* ------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (!target || reduceMotion) return;
    var start = performance.now();
    var duration = 1100;

    function step(now) {
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(step);
    }
    el.textContent = '0';
    window.requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        entry.target.querySelectorAll('[data-count]').forEach(animateCount);
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
    document.querySelectorAll('[data-count]').forEach(animateCount);
  }

  /* ------------------------------------------------------------------ */
  /* Project filters                                                     */
  /* ------------------------------------------------------------------ */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var projectCards = Array.prototype.slice.call(document.querySelectorAll('#project-grid .pcard'));

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      filterButtons.forEach(function (other) {
        other.classList.toggle('is-active', other === button);
      });

      projectCards.forEach(function (card) {
        var cats = (card.getAttribute('data-cats') || '').split(/\s+/);
        var show = filter === 'all' || cats.indexOf(filter) !== -1;
        card.classList.toggle('is-hidden', !show);
        if (show && !reduceMotion) {
          card.classList.remove('is-in');
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () { card.classList.add('is-in'); });
          });
        }
      });
    });
  });

  /* ------------------------------------------------------------------ */
  /* Accordion                                                           */
  /* ------------------------------------------------------------------ */
  var accItems = Array.prototype.slice.call(document.querySelectorAll('.acc-item'));

  accItems.forEach(function (item) {
    var trigger = item.querySelector('.acc-trigger');
    var panel = item.querySelector('.acc-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      accItems.forEach(function (other) {
        other.classList.remove('is-open');
        var otherTrigger = other.querySelector('.acc-trigger');
        var otherPanel = other.querySelector('.acc-panel');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.style.maxHeight = '0px';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  window.addEventListener('resize', function () {
    accItems.forEach(function (item) {
      if (!item.classList.contains('is-open')) return;
      var panel = item.querySelector('.acc-panel');
      if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  });

  /* ------------------------------------------------------------------ */
  /* Hero stage pointer parallax                                         */
  /* ------------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-parallax-stage]').forEach(function (stage) {
      var target = stage.classList.contains('hero-stage') ? stage : stage.querySelector('.hero-stage');
      if (!target) return;
      stage.addEventListener('mousemove', function (event) {
        var rect = stage.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        var y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        target.style.setProperty('--mx', x.toFixed(3));
        target.style.setProperty('--my', y.toFixed(3));
      });
      stage.addEventListener('mouseleave', function () {
        target.style.setProperty('--mx', '0');
        target.style.setProperty('--my', '0');
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Demo lightbox                                                       */
  /* ------------------------------------------------------------------ */
  var modal = document.getElementById('demo-modal');
  var modalTitle = document.getElementById('demo-modal-title');
  var modalFrame = document.getElementById('demo-modal-iframe');
  var modalLoader = document.getElementById('demo-modal-loader');
  var modalExternal = document.getElementById('demo-modal-external');
  var modalClose = document.getElementById('demo-modal-close');
  var lastFocused = null;

  function openDemo(url, title) {
    if (!modal || !modalFrame) {
      window.open(url, '_blank', 'noopener');
      return;
    }
    lastFocused = document.activeElement;
    modalTitle.textContent = title || 'Live demo';
    modalExternal.setAttribute('href', url);
    modalLoader.classList.remove('is-done');
    modalFrame.src = url;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    window.setTimeout(function () { if (modalClose) modalClose.focus(); }, 60);
  }

  function closeDemo() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    window.setTimeout(function () {
      modalFrame.src = 'about:blank';
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }, 420);
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest ? event.target.closest('[data-demo-url]') : null;
    if (!trigger) return;
    event.preventDefault();
    openDemo(trigger.getAttribute('data-demo-url'), trigger.getAttribute('data-demo-title'));
  });

  if (modalFrame) {
    modalFrame.addEventListener('load', function () {
      if (modalFrame.src && modalFrame.src !== 'about:blank' && modalLoader) {
        modalLoader.classList.add('is-done');
      }
    });
  }
  if (modalClose) modalClose.addEventListener('click', closeDemo);
  window.PortfolioDemo = { open: openDemo, close: closeDemo };
  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeDemo();
    });
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeDemo();
  });

  /* ------------------------------------------------------------------ */
  /* 3D conveyor failure fallback                                        */
  /* ------------------------------------------------------------------ */
  window.setTimeout(function () {
    if (window.__conveyorReady) return;
    var fallback = document.getElementById('conveyor-fallback');
    var ringCanvas = document.getElementById('ring-canvas');
    if (!fallback) return;
    fallback.hidden = false;
    if (ringCanvas) ringCanvas.style.display = 'none';
  }, 8000);

  /* ------------------------------------------------------------------ */
  /* Footer year                                                         */
  /* ------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
