/*
 * MatchAuto Assistant — content script for the reference sites.
 * The panel is shown, but no automation runs: real-site adapters are not implemented
 * until the DOM investigation and the terms-of-use review are done.
 */
(function () {
  'use strict';

  var host = location.hostname || '';
  var site = /(^|\.)pairs\.lv$/.test(host) ? 'Pairs'
    : /(^|\.)with\.is$/.test(host) ? 'With'
      : /(^|\.)tinder\.com$/.test(host) ? 'Tinder'
        : /(^|\.)tokyo-calendar-date\.jp$/.test(host) ? 'Tokare' : null;
  if (!site) return;

  var root = document.createElement('div');
  root.className = 'maa-root';
  root.id = 'maa-root';
  document.documentElement.appendChild(root);

  var adapter = {
    supported: false,
    site: site,
    reason: 'このサイトの自動操作は未実装です。実DOMの調査と利用規約の確認が完了するまで、パネルの表示のみを行います。'
  };

  if (window.MAA && window.MAA.Panel) {
    var panel = new window.MAA.Panel({ site: site, adapter: adapter, root: root, collapsed: true, collapsible: true });
    panel.init();
  }
})();
