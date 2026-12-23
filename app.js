(function () {
  // Mobile drawer
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Countdown to the CS 101 final (27 Dec 2026, 17:00 Cairo)
  var cd = document.getElementById('countdown');
  if (cd) {
    var target = new Date('2026-12-27T17:00:00+02:00').getTime();
    var tick = function () {
      var diff = target - Date.now();
      if (diff <= 0) {
        cd.textContent = 'الامتحان بدأ';
        return;
      }
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      cd.textContent = d + ' يوم و ' + h + ' ساعة';
      cd.setAttribute('title', d + ' يوم، ' + h + ' ساعة، ' + m + ' دقيقة');
    };
    tick();
    setInterval(tick, 60000);
  }

  // Inline slide viewer: click to load the PDF reader in place
  document.querySelectorAll('[data-slides]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = document.getElementById('slides-box');
      if (!box) return;
      var src = btn.getAttribute('data-slides');
      box.innerHTML = '<iframe src="' + src + '" title="سلايدات المحاضرة" loading="lazy" allow="fullscreen"></iframe>';
      btn.disabled = true;
      btn.textContent = 'السلايدات مفتوحة تحت';
    });
  });
})();
