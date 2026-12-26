// Says on screen what went wrong if the game can't start, instead of leaving a blank page.
// Written in very old JavaScript on purpose, so that it still runs on a device too old for the rest.
var Trouble = (function () {
  var FLAG = 'raptor-ridge-crashes', told = false, crashes = 0;
  function remember(n) { try { localStorage.setItem(FLAG, n); } catch (e) { } }

  // The flag is up while the game is on screen and down when it is put away properly. If it is still up when the
  // page opens, the device gave up on the game last time (usually too little memory), so it starts lighter.
  try { var was = (localStorage.getItem(FLAG) || '').split(','); crashes = Math.min(2, (+was[0] || 0) + (was[1] === 'on' ? 1 : 0)); } catch (e) { }
  function onScreen() { remember(crashes + (document.hidden ? ',off' : ',on')); }
  document.addEventListener('visibilitychange', onScreen);
  window.addEventListener('pageshow', onScreen);
  window.addEventListener('pagehide', function () { remember(crashes + ',off'); });
  onScreen();

  function device() {
    var ua = navigator.userAgent, v = /Version\/([\d.]+)/.exec(ua) || /Chrom\w*\/([\d.]+)/.exec(ua);
    return 'Browser ' + (v ? v[1] : '?') + ', screen ' + window.innerWidth + ' x ' + window.innerHeight + ' at ' + (window.devicePixelRatio || 1) + ', starts lost ' + crashes;
  }
  function tell(what, detail) {
    if (told) return; told = true;
    var box = document.createElement('div'), add = function (tag, text, style) { var e = document.createElement(tag); e.textContent = text; e.style.cssText = style; box.appendChild(e); return e; };
    box.id = 'trouble';
    box.style.cssText = 'position:fixed;left:5%;right:5%;top:8%;z-index:99;max-width:560px;margin:0 auto;padding:18px;border-radius:20px;border:4px solid #2c6a1e;background:#fffaf0;color:#17351f;font:17px sans-serif;text-align:center';
    add('b', '🦖 The dinosaurs won’t wake up', 'display:block;font-size:22px;margin-bottom:8px');
    add('div', what, 'margin-bottom:12px');
    add('button', 'Try again', 'font:bold 18px sans-serif;padding:10px 22px;border-radius:14px;border:3px solid #2c6a1e;background:#8be06a;color:#103').onclick = function () { location.reload(); };
    add('small', 'For a grown-up, please send a picture of this: ' + (detail || 'no details') + '. ' + device(), 'display:block;margin-top:14px;font-size:13px;word-break:break-word;-webkit-user-select:text;user-select:text');
    document.body.appendChild(box);
  }
  var GENERAL = 'Something went wrong while the game was starting.';
  window.addEventListener('error', function (e) { if (!window.__ready && e.message) tell(GENERAL, e.message + ' (' + String(e.filename).split('/').pop().split('?')[0] + ' ' + e.lineno + ')'); });
  window.addEventListener('unhandledrejection', function (e) { if (!window.__ready) tell(GENERAL, String(e.reason && e.reason.message || e.reason)); });
  // The game needs WebGL 2, which came with iPadOS 15. Older ones may not even be able to read the game's code, so say so here.
  document.addEventListener('DOMContentLoaded', function () { if (typeof WebGL2RenderingContext === 'undefined') tell('This game needs a newer device or a newer version of its software. An iPad needs iPadOS 15 or later: look in Settings, General, Software Update.', 'no WebGL 2'); });
  setTimeout(function () { if (!window.__ready) tell('This is taking a long time. Check the internet connection, then try again.', 'not ready after 60 seconds, ' + document.getElementById('loading').textContent); }, 60000);

  return { tell: tell, crashes: crashes, clear: function () { var b = document.getElementById('trouble'); if (b) b.parentNode.removeChild(b); told = false; } };
})();
