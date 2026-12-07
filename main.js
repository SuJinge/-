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

  /* ---------- 页内锚点：显式滚动 + 当前栏目高亮 ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var navAnchors = document.querySelectorAll('.nav-links a');

  var setActive = function (id) {
    navAnchors.forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('href') === '#' + id);
    });
  };

  var jumpTo = function (target) {
    var offset = (nav ? nav.offsetHeight : 74) + 14;
    var y = window.pageYOffset + target.getBoundingClientRect().top - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  if (document.body.classList.contains('home')) {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href').slice(1);
        var t = id && document.getElementById(id);
        if (!t) return;

        e.preventDefault();
        if (navLinks.classList.contains('open')) closeMenu();
        jumpTo(t);
        setActive(id);
        if (history.replaceState) history.replaceState(null, '', '#' + id);
      });
    });

    var spySections = [].filter.call(document.querySelectorAll('section[id]'), function (s) {
      return s.id !== 'top';
    });

    var spy = function () {
      var line = (nav ? nav.offsetHeight : 74) + 40;
      var current = '';
      spySections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= line) current = s.id;
      });
      setActive(current);
    };

    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('scrollend', spy);
    spy();
  }

  /* ---------- 鲜达编码查询：按编码出不同链路 ---------- */
  var traceForm = document.getElementById('traceForm');
  var traceLog = document.getElementById('traceLog');
  var traceCode = document.getElementById('traceCode');
  var traceMeta = document.getElementById('traceMeta');
  var traceNote = document.getElementById('traceNote');

  var PROFILES = [
    {
      tier: '当日鲜 · 叶菜',
      place: '环湖农场 A3 区',
      temp: '4℃',
      test: '农残 12 项 · 合格',
      routes: ['广州天河', '深圳南山', '东莞南城', '惠州惠城'],
      nodes: [
        { t: '04:17', k: '带露采收', d: '按订单现采，只取当天成熟度最好的一批 · 批次 {batch}' },
        { t: '06:30', k: '田头预冷', d: '芯温降到 {temp} 以下，锁住水分和脆度' },
        { t: '14:00', k: '冷链发车', d: '温控记录已上传，途中不再开箱' },
        { t: '次日 07:00', k: '抵达餐桌', d: '{route} · 扫码可复核全部台账' }
      ]
    },
    {
      tier: '三日鲜 · 菌菇汤料',
      place: '菌房 D1 + 山地采集点',
      temp: '2℃',
      test: '农残 16 项 · 合格',
      routes: ['广州海珠', '深圳福田', '东莞松山湖', '惠州大亚湾'],
      nodes: [
        { t: '05:40', k: '菌房采收', d: '只取当季成熟菇体，切面朝下装筐 · 批次 {batch}' },
        { t: '07:10', k: '产地预冷', d: '芯温降到 {temp} 以下，抑制开伞' },
        { t: '09:20', k: '锁鲜分装', d: '按份抽真空，附干燥剂与烹饪卡' },
        { t: '15:30', k: '冷链发车', d: '全程 {temp} 温控，实时上传温度曲线' },
        { t: '次日 09:00', k: '抵达餐桌', d: '{route} · 三日窗口内风味稳定' }
      ]
    },
    {
      tier: '时令限定 · 当季物产',
      place: '坡地 B2 区',
      temp: '6℃',
      test: '重金属 3 项 · 合格',
      routes: ['广州越秀', '深圳罗湖', '东莞莞城', '惠州惠阳'],
      nodes: [
        { t: '03:50', k: '限批采收', d: '本批只收 {limit} 份，收完即止 · 批次 {batch}' },
        { t: '06:00', k: '产地预冷', d: '芯温降到 {temp} 以下，保留当季风味' },
        { t: '08:30', k: '限量分拣', d: '按大小与成熟度分级，次果不进盒' },
        { t: '16:00', k: '冷链发车', d: '当日发车，不压库不过夜' },
        { t: '次日 08:30', k: '抵达餐桌', d: '{route} · 批次售完即止' }
      ]
    },
    {
      tier: '社区鲜站自提',
      place: '环湖农场 A1 区',
      temp: '4℃',
      test: '农残 12 项 · 合格',
      routes: ['天河·骏景鲜站', '南山·科苑鲜站', '南城·西平鲜站', '惠城·江北鲜站'],
      nodes: [
        { t: '04:40', k: '带露采收', d: '按鲜站订单采，同批次统一编号 · 批次 {batch}' },
        { t: '06:50', k: '田头预冷', d: '芯温降到 {temp} 以下' },
        { t: '12:20', k: '鲜站发车', d: '按站点分箱，箱内放温度记录贴' },
        { t: '18:00', k: '到站可自提', d: '{route} · 自提码 {pick}' }
      ]
    },
    {
      tier: '餐饮直营店直配',
      place: '鲜友直营店后厨',
      temp: '4℃',
      test: '农残 12 项 · 当日公示',
      routes: ['河源·万绿湖店', '河源·坚基店'],
      nodes: [
        { t: '05:40', k: '后厨订单采收', d: '按当日菜单定量采，不做隔夜备货 · 批次 {batch}' },
        { t: '07:20', k: '预冷直送', d: '芯温降到 {temp} 以下，专车不中转' },
        { t: '10:30', k: '到店开餐', d: '{route} · 公示墙标注到店时间' }
      ]
    }
  ];

  var traceAnimId = 0;

  var pad2 = function (n) { return n < 10 ? '0' + n : '' + n; };

  var jitter = function (t, off) {
    var m = /^(次日\s*)?(\d{1,2}):(\d{2})$/.exec(t);
    if (!m) return t;
    var h = parseInt(m[2], 10);
    var mi = parseInt(m[3], 10) + off;
    if (mi < 0) { mi += 60; h = (h + 23) % 24; }
    if (mi > 59) { mi -= 60; h = (h + 1) % 24; }
    return (m[1] || '') + pad2(h) + ':' + pad2(mi);
  };

  var renderTrace = function (raw, animate) {
    var digits = (raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    var ok = /^WL\d{8,12}$/.test(digits);
    var btn = traceForm.querySelector('button');

    traceLog.innerHTML = '';

    if (!ok) {
      if (traceMeta) traceMeta.hidden = true;
      traceLog.classList.remove('fresh');
      traceLog.innerHTML = '<li class="is-err"><span>查无</span><div><b>没查到这串编码</b><em>编码印在盒盖内侧，形如 WL 2601205 0417，字母 WL 开头、后面 8–12 位数字。</em></div></li>';
      if (traceNote) traceNote.textContent = '每盒一码，不重复使用；查不到就直接打 0762-3866668。';
      return;
    }

    var seed = 0;
    for (var ci = 2; ci < digits.length; ci++) {
      seed = (seed * 31 + digits.charCodeAt(ci)) % 100003;
    }
    var p = PROFILES[seed % PROFILES.length];
    var route = p.routes[seed % p.routes.length];
    var batch = 'WL' + digits.slice(2, 6) + '-' + pad2(seed % 90 + 10);
    var pick = '8' + pad2(seed % 90 + 10) + pad2(seed % 60 + 10);
    var limit = (seed % 60 + 40) + '';
    var off = (seed % 17) - 8;

    if (traceMeta) {
      traceMeta.hidden = false;
      document.getElementById('tmItem').textContent = p.tier + ' · 共 ' + p.nodes.length + ' 个节点';
      document.getElementById('tmPlace').textContent = p.place;
      document.getElementById('tmBatch').textContent = batch;
      document.getElementById('tmTest').textContent = p.test;
    }

    var fill = function (str) {
      return str.replace('{batch}', batch).replace('{route}', route)
                .replace('{temp}', p.temp).replace('{pick}', pick).replace('{limit}', limit);
    };

    var isPromise = function (k) { return /抵达|到店|可自提/.test(k); };

    var html = p.nodes.map(function (n) {
      var t = isPromise(n.k) ? n.t : jitter(n.t, off);
      return '<li><span>' + t + '</span><div><b>' + fill(n.k) +
             '</b><em>' + fill(n.d) + '</em></div></li>';
    }).join('');
    traceLog.innerHTML = html;

    if (traceNote) {
      traceNote.textContent = '这盒走的是「' + p.tier + '」链路，共 ' + p.nodes.length +
        ' 个节点 · 样张演示，正式版接入云鲜踪';
    }

    if (animate === false) { return; }

    traceAnimId++;
    var myId = traceAnimId;
    traceLog.classList.add('fresh');
    traceLog.querySelectorAll('li').forEach(function (li, i) {
      window.setTimeout(function () { li.classList.add('on'); }, 110 * i);
    });
    window.setTimeout(function () {
      if (myId === traceAnimId) traceLog.classList.remove('fresh');
    }, 120 * traceLog.querySelectorAll('li').length + 500);
  };

  if (traceForm && traceLog && traceCode) {
    traceForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = traceForm.querySelector('button');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = '查询中…';

      window.setTimeout(function () {
        btn.disabled = false;
        btn.textContent = label;
        renderTrace(traceCode.value, true);
      }, 380);
    });

    renderTrace(traceCode.value, false);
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
