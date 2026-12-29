/*
 * Demo target site (fictional). The panel's automation loop runs against this page:
 * open a profile, verify the detail screen, mark it visited, go back, repeat.
 */
(function () {
  'use strict';

  var NAMES = ['あかり', 'ゆい', 'みなみ', 'さくら', 'りん', 'えみ', 'ほのか', 'なつ', 'かえで', 'あおい',
    'ゆな', 'みお', 'れな', 'ちひろ', 'まお', 'ふみか', 'ひなた', 'ここな', 'るな', 'ももか',
    'えりな', 'しょうた', 'ゆうと', 'こうき', 'れん', 'はると', 'たいち', 'ゆきひろ', 'そうた', 'けんと'];
  var AGES = [22, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34];
  var TOTAL = 60;

  var visited = new Set(JSON.parse(localStorage.getItem('maaDemoVisited') || '[]'));
  var site = localStorage.getItem('maaDemoSite') || 'Pairs';
  var grid = document.getElementById('demoGrid');
  var detail = document.getElementById('demoDetail');
  var panel = null;

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function saveVisited() {
    localStorage.setItem('maaDemoVisited', JSON.stringify(Array.from(visited)));
    updateCount();
  }

  function updateCount() {
    var el = document.getElementById('demoVisitedCount');
    if (el) el.textContent = '訪問 ' + visited.size + ' / ' + TOTAL;
  }

  function nameOf(i) {
    return NAMES[i % NAMES.length] + (i >= NAMES.length ? ' ' + (Math.floor(i / NAMES.length) + 1) : '');
  }

  function renderGrid() {
    var html = '';
    for (var i = 0; i < TOTAL; i++) {
      var id = 'p' + (i + 1);
      var name = nameOf(i);
      var isVisited = visited.has(id);
      html += '<button class="demo-card' + (isVisited ? ' is-visited' : '') + '" data-id="' + id + '" data-name="' + name + '">' +
        '<span class="demo-card__visited"' + (isVisited ? '' : ' hidden') + '>足あと済</span>' +
        '<span class="demo-card__avatar">' + name.charAt(0) + '</span>' +
        '<span class="demo-card__name">' + name + '</span>' +
        '<span class="demo-card__age">' + AGES[i % AGES.length] + '歳</span>' +
        '</button>';
    }
    grid.innerHTML = html;
    updateCount();
  }

  function openDetail(card) {
    detail.dataset.id = card.dataset.id;
    document.getElementById('detailAvatar').textContent = card.dataset.name.charAt(0);
    document.getElementById('detailName').textContent = card.dataset.name;
    document.getElementById('detailMeta').textContent = card.querySelector('.demo-card__age').textContent;
    detail.classList.add('is-open');
  }

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.demo-card');
    if (card) openDetail(card);
  });

  detail.addEventListener('click', function (e) {
    if (e.target.hasAttribute('data-close') || e.target === detail) detail.classList.remove('is-open');
  });

  document.getElementById('demoResetVisited').addEventListener('click', function () {
    visited.clear();
    saveVisited();
    renderGrid();
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-site]'), function (btn) {
    btn.addEventListener('click', function () {
      site = btn.getAttribute('data-site');
      adapter.site = site;
      localStorage.setItem('maaDemoSite', site);
      Array.prototype.forEach.call(document.querySelectorAll('[data-site]'), function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      if (panel) panel.setSite(site);
    });
  });

  var adapter = {
    supported: true,
    site: site,
    step: async function () {
      var cards = Array.prototype.slice.call(document.querySelectorAll('.demo-card'));
      var next = null;
      for (var i = 0; i < cards.length; i++) {
        if (!visited.has(cards[i].dataset.id)) { next = cards[i]; break; }
      }
      if (!next) return { ok: true, done: true };

      var failBox = document.getElementById('demoFailNext');
      if (failBox && failBox.checked) {
        failBox.checked = false;
        return { ok: false, reason: 'unknown', message: '画面遷移を確認できず停止しました（unknown）' };
      }

      var id = next.dataset.id;
      next.click();
      await sleep(450);
      var open = document.querySelector('.demo-detail.is-open');
      if (!open || open.dataset.id !== id) {
        return { ok: false, reason: 'unknown', message: '画面遷移を確認できず停止しました（unknown）' };
      }

      visited.add(id);
      next.classList.add('is-visited');
      var badge = next.querySelector('.demo-card__visited');
      if (badge) badge.hidden = false;
      saveVisited();

      var close = open.querySelector('[data-close]');
      if (close) close.click();
      await sleep(250);
      return { ok: true, id: id };
    }
  };

  renderGrid();
  updateCount();

  if (window.MAA && window.MAA.Panel) {
    panel = new window.MAA.Panel({
      site: site,
      adapter: adapter,
      root: document.getElementById('maa-root'),
      collapsed: false,
      collapsible: false
    });
    panel.init();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-site]'), function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-site') === site);
  });
})();
