(function () {
  // About link (kept out of the static nav so existing pages stay identical)
  var nav = document.querySelector('.nav-links');
  var drawer = document.querySelector('.drawer');
  if (nav && !nav.querySelector('a[href$="about.html"]')) {
    var a = document.createElement('a');
    a.href = 'about.html';
    a.textContent = 'عن المادة';
    if (location.pathname.indexOf('about.html') > -1) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  }
  if (drawer && !drawer.querySelector('a[href$="about.html"]')) {
    var b = document.createElement('a');
    b.href = 'about.html';
    b.textContent = 'عن المادة';
    drawer.appendChild(b);
  }

  // HTML & CSS link, placed between SQL and الأسئلة
  [document.querySelector('.nav-links'), drawer].forEach(function (box) {
    if (!box || box.querySelector('a[href$="html-css.html"]')) return;
    var l = document.createElement('a');
    l.href = 'html-css.html';
    l.textContent = 'HTML & CSS';
    if (location.pathname.indexOf('html-css.html') > -1) l.setAttribute('aria-current', 'page');
    var q = box.querySelector('a[href$="questions.html"]');
    if (q && q.parentNode === box) box.insertBefore(l, q); else box.appendChild(l);
  });

  // Logo in the nav (replaces the 101 tile) and the favicon
  document.querySelectorAll('.brand-mark').forEach(function (m) {
    if (m.querySelector('img')) return;
    m.style.background = 'transparent';
    m.style.padding = '0';
    m.style.overflow = 'hidden';
    m.innerHTML = '<img src="files/logo-192.png" alt="IT Study" style="width:100%;height:100%;object-fit:cover;border-radius:10px;display:block">';
  });
  var icon = document.querySelector('link[rel="icon"]');
  if (icon) { icon.href = 'files/logo-64.png'; icon.type = 'image/png'; }

  // Footer credit
  var foot = document.querySelector('footer .foot');
  if (foot && !foot.querySelector('.credit')) {
    var cr = document.createElement('p');
    cr.className = 'credit';
    cr.style.cssText = 'margin:6px 0 0;font-size:12.5px;color:var(--muted-2);letter-spacing:.4px';
    cr.textContent = 'Made By Basel Ayman · IT STUDY';
    foot.appendChild(cr);
  }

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
