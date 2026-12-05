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

  if (navToggle && navLinks) {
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
  }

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

  /* ---------- 鲜达编码查询（样张演示） ---------- */
  var traceForm = document.getElementById('traceForm');
  var traceLog = document.getElementById('traceLog');
  var traceCode = document.getElementById('traceCode');

  if (traceForm && traceLog && traceCode) {
    var runTrace = function () {
      var code = (traceCode.value || '').replace(/\s/g, '');
      var ok = code.length >= 6;
      var btn = traceForm.querySelector('button');
      var label = btn.textContent;

      btn.disabled = true;
      btn.textContent = ok ? '查询中…' : '编码太短';

      traceLog.classList.remove('fresh');
      traceLog.querySelectorAll('li').forEach(function (li) { li.classList.remove('on'); });

      window.setTimeout(function () {
        btn.disabled = false;
        btn.textContent = label;
        if (!ok) return;
        traceLog.classList.add('fresh');
        traceLog.querySelectorAll('li').forEach(function (li, i) {
          window.setTimeout(function () { li.classList.add('on'); }, 120 * i);
        });
      }, 520);
    };

    traceForm.addEventListener('submit', function (e) {
      e.preventDefault();
      runTrace();
    });
  }

  /* ---------- 看菜谱选菜：切菜 + 装盒 ---------- */
  var dkVegs = document.querySelectorAll('.dk-veg');
  var dkPanels = document.querySelectorAll('.dk-panel');
  var dkAdds = document.querySelectorAll('.dk-add');
  var dkPicked = document.getElementById('dkPicked');
  var dkClear = document.getElementById('dkClear');
  var dkGo = document.getElementById('dkGo');
  var basket = [];

  if (dkVegs.length && dkPanels.length) {
    dkVegs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-veg');
        dkVegs.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        dkPanels.forEach(function (p) {
          p.classList.toggle('on', p.getAttribute('data-panel') === id);
        });
      });
    });
  }

  var renderBasket = function () {
    if (!dkPicked) return;

    if (basket.length) {
      dkPicked.textContent = '已装 ' + basket.length + ' 样：' + basket.join('、') + '（按当日称重，归入今日鲜盒）';
      dkPicked.classList.add('has');
    } else {
      dkPicked.textContent = '还没选菜 · 点“加进盒子”就好';
      dkPicked.classList.remove('has');
    }

    if (dkClear) dkClear.hidden = basket.length === 0;
    if (dkGo) dkGo.textContent = basket.length ? '就这 ' + basket.length + ' 样，去下单' : '去小店挑';

    dkAdds.forEach(function (b) {
      var on = basket.indexOf(b.getAttribute('data-add')) !== -1;
      b.classList.toggle('on', on);
      b.textContent = on ? '已装进盒子' : '加进盒子';
    });
  };

  dkAdds.forEach(function (b) {
    b.addEventListener('click', function () {
      var name = b.getAttribute('data-add');
      var i = basket.indexOf(name);
      if (i === -1) { basket.push(name); } else { basket.splice(i, 1); }
      renderBasket();
    });
  });

  if (dkClear) {
    dkClear.addEventListener('click', function () {
      basket = [];
      renderBasket();
    });
  }

  renderBasket();

  /* ---------- 留电话表单 ---------- */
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
      var btn = form.querySelector('button[type="submit"]');
      btn.textContent = '已收到，今天 20:00 前联系你';
      btn.disabled = true;
    });

    form.addEventListener('input', function (e) {
      if (e.target.style) e.target.style.borderColor = '';
    });
  }
})();
