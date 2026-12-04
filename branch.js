/* 万绿印象 · 支线详情页交互 */
(function () {
  'use strict';

  var form = document.getElementById('traceDemo');
  if (!form) return;

  var input = document.getElementById('traceCode');
  var btn = document.getElementById('traceBtn');
  var log = document.getElementById('traceLog');
  var rows = log ? Array.prototype.slice.call(log.children) : [];
  var timer = null;

  var run = function () {
    if (!rows.length) return;

    var code = (input.value || '').trim();
    if (!code) {
      input.focus();
      input.style.borderColor = '#C0573F';
      return;
    }
    input.style.borderColor = '';

    if (timer) window.clearInterval(timer);
    rows.forEach(function (r) { r.classList.remove('on'); });
    btn.disabled = true;

    var i = 0;
    timer = window.setInterval(function () {
      if (i >= rows.length) {
        window.clearInterval(timer);
        timer = null;
        btn.disabled = false;
        return;
      }
      rows[i].classList.add('on');
      i += 1;
    }, 260);
  };

  btn.addEventListener('click', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); run(); }
  });
  input.addEventListener('input', function () { input.style.borderColor = ''; });

  /* 首屏加载后自动演示一次，让静态页也能看出这是可查的时间轴 */
  window.setTimeout(run, 700);
})();
