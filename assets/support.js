/*
 * BestFit 360 — контакты поддержки. ЕДИНСТВЕННОЕ место, где хранится номер.
 * Чтобы сменить номер, поменяйте константы ниже — больше нигде править не нужно.
 *
 * Разметка в HTML (номер в страницах не пишем):
 *   <a data-support="whatsapp">Написать в WhatsApp</a>
 *       → href = wa.me-ссылка с готовым текстом, target="_blank", rel="noopener".
 *   <a data-support="phone"></a>
 *       → href = tel:…; пустой элемент получает номер текстом.
 *   <a data-support="phone" data-support-text>…</a>
 *       → то же, но текст заменяется номером всегда (атрибут без значения).
 *   data-support-text работает и для whatsapp-ссылок.
 *
 * Плавающая кнопка WhatsApp добавляется автоматически на каждой странице,
 * где подключён скрипт. Отключить на странице: <body data-support-fab="off">.
 */
(function () {
  'use strict';

  var SUPPORT_DIGITS = '77772350420';              // для wa.me и tel:, без «+»
  var SUPPORT_DISPLAY = '+7 777 235 04 20';        // как номер показывается на сайте
  var SUPPORT_MESSAGE = 'Здравствуйте, нужна помощь с BestFit 360';
  var FAB_LABEL = 'Поддержка 24/7';
  var FAB_ARIA = 'Написать в поддержку в WhatsApp';

  var WHATSAPP_URL = 'https://wa.me/' + SUPPORT_DIGITS + '?text=' + encodeURIComponent(SUPPORT_MESSAGE);
  var PHONE_URL = 'tel:+' + SUPPORT_DIGITS;

  var WA_ICON =
    '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">' +
    '<path fill="currentColor" d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.66-1.74A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3zm0 23.8c-1.98 0-3.92-.53-5.61-1.53l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.76 10.76 0 0 1 5.2 16c0-5.96 4.86-10.82 10.84-10.82 5.97 0 10.8 4.86 10.8 10.82 0 5.97-4.84 10.8-10.8 10.8zm5.93-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.17-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38z"/>' +
    '</svg>';

  function fill(root) {
    var els = (root || document).querySelectorAll('[data-support]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var kind = el.getAttribute('data-support');
      var forceText = el.hasAttribute('data-support-text');
      if (kind === 'whatsapp') {
        el.setAttribute('href', WHATSAPP_URL);
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
        if (forceText) el.textContent = SUPPORT_DISPLAY;
      } else if (kind === 'phone') {
        el.setAttribute('href', PHONE_URL);
        if (forceText || !el.textContent.trim()) el.textContent = SUPPORT_DISPLAY;
      }
    }
  }

  function addFab() {
    if (document.body.getAttribute('data-support-fab') === 'off') return;
    if (document.querySelector('.support-fab')) return;
    var a = document.createElement('a');
    a.className = 'support-fab';
    a.setAttribute('data-support', 'whatsapp');
    a.setAttribute('aria-label', FAB_ARIA);
    a.innerHTML = WA_ICON + '<span class="support-fab-label">' + FAB_LABEL + '</span>';
    document.body.appendChild(a);
    document.body.classList.add('has-support-fab');
  }

  function init() {
    addFab();
    fill(document);
  }

  window.BestFitSupport = {
    digits: SUPPORT_DIGITS,
    display: SUPPORT_DISPLAY,
    whatsappUrl: WHATSAPP_URL,
    phoneUrl: PHONE_URL,
    fill: fill
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
