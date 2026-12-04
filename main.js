/* 万绿印象 · 官网交互 */
(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var navLinks = document.getElementById('navLinks');
  var navToggle = document.getElementById('navToggle');

  /* ---------- 导航：滚动变色 ---------- */
  var onScroll = function () {
    if (window.scrollY > 24) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 移动端菜单 ---------- */
  var closeMenu = function () {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeMenu();
  });

  /* ---------- 滚动淡入 ---------- */
  var items = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Math.min(i * 70, 280);
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 预约表单 ---------- */
  var form = document.getElementById('orderForm');
  var done = document.getElementById('formDone');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.querySelector('[name="name"]');
      var phone = form.querySelector('[name="phone"]');
      var city = form.querySelector('[name="city"]');

      [name, phone, city].forEach(function (field) {
        field.style.borderColor = '';
      });

      var ok = true;

      if (!name.value.trim()) {
        name.style.borderColor = '#C0573F';
        ok = false;
      }
      if (!/^1\d{10}$/.test(phone.value.trim().replace(/\s|-/g, ''))) {
        phone.style.borderColor = '#C0573F';
        ok = false;
      }
      if (!city.value) {
        city.style.borderColor = '#C0573F';
        ok = false;
      }

      if (!ok) {
        (name.value.trim() ? (city.value ? phone : city) : name).focus();
        return;
      }

      done.hidden = false;
      form.querySelector('button[type="submit"]').textContent = '已提交，等我们联系你';
      form.querySelector('button[type="submit"]').disabled = true;
    });

    form.addEventListener('input', function (e) {
      if (e.target.style) e.target.style.borderColor = '';
    });
  }
})();
