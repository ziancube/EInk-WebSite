/* ============================================================
   资安 · 万象墨境 — 官方下载页
   只做四件事：
   1. 识别当前设备，把对应按钮排到前面并加描边
   2. App Store 链接还没填时，点击给出友好提示而不是跳到空页
   3. 微信内置浏览器里提示「在浏览器中打开」
   4. APK 尚未上传时点击给出提示
   ============================================================ */

(function () {
  'use strict';

  var root      = document.documentElement;
  var btnAndroid = document.getElementById('btn-android');
  var btnIos     = document.getElementById('btn-ios');
  var toastEl    = document.getElementById('toast');
  var wechatEl   = document.getElementById('wechat-tip');
  var ua         = navigator.userAgent || '';

  /* ---------- 设备识别 ---------- */
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var isWeChat = /MicroMessenger/i.test(ua);

  if (isIOS)     root.classList.add('is-ios');
  if (isAndroid) root.classList.add('is-android');
  if (isWeChat)  root.classList.add('is-wechat');

  if (isIOS)     btnIos.classList.add('btn--current');
  if (isAndroid) btnAndroid.classList.add('btn--current');

  /* ---------- 轻提示 ---------- */
  var ctaEl = document.querySelector('.cta');
  var toastTimer = null;

  // 提示条浮在按钮组正上方，避免挡住另一颗按钮
  function placeToast() {
    if (!ctaEl || !toastEl) return;
    toastEl.style.bottom = 'auto';
    toastEl.style.top = '';
    var rect = ctaEl.getBoundingClientRect();
    toastEl.style.bottom = Math.round(window.innerHeight - rect.top + 14) + 'px';
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    placeToast();
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-on');
    }, 2800);
  }

  /* ---------- App Store 链接 ---------- */
  var APP_STORE_FALLBACK = 'iOS 版即将上架，敬请期待';

  function appStoreReady() {
    var href = (btnIos.getAttribute('href') || '').trim();
    return href !== '' && href !== '#' && href.indexOf('#') !== 0;
  }

  if (!appStoreReady()) {
    btnIos.setAttribute('aria-disabled', 'true');
    btnIos.removeAttribute('target');
  }

  btnIos.addEventListener('click', function (event) {
    if (isWeChat) {
      event.preventDefault();
      toast('请点右上角「···」→「在浏览器中打开」');
      return;
    }
    if (!appStoreReady()) {
      event.preventDefault();
      toast(APP_STORE_FALLBACK);
    }
  });

  /* ---------- Android 安装包 ---------- */
  var apkMissing = false;

  btnAndroid.addEventListener('click', function (event) {
    if (isWeChat) {
      event.preventDefault();
      toast('请点右上角「···」→「在浏览器中打开」');
      return;
    }
    if (apkMissing) {
      event.preventDefault();
      toast('安装包暂未就绪，请稍后再试');
    }
  });

  // 线上环境先探一下 APK 是否存在，免得用户点了没反应
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    var apkUrl = btnAndroid.getAttribute('href');
    if (apkUrl && apkUrl !== '#') {
      fetch(apkUrl, { method: 'HEAD', cache: 'no-store' })
        .then(function (res) {
          if (res.status === 404 || res.status === 403) {
            apkMissing = true;
          }
        })
        .catch(function () { /* 探测失败就当它存在 */ });
    }
  }

  /* ---------- 微信提示条 ---------- */
  if (isWeChat && wechatEl) {
    wechatEl.hidden = false;
  }
})();
