/* MatchAuto Assistant — toolbar popup with live status. */
(function () {
  'use strict';

  var state = null;

  function send(msg) {
    return new Promise(function (resolve) {
      chrome.runtime.sendMessage(msg, function (res) { resolve(res || { ok: false, error: '応答がありません' }); });
    });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function dateLabel(t) {
    if (!t) return '';
    var d = new Date(t);
    return d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate();
  }

  async function refresh() {
    state = await send({ type: 'state/get', site: 'Pairs' });
    if (state && state.serverNow !== undefined) render();
  }

  function render() {
    var s = state;
    var user = s.user;
    var vip = s.isVIP;
    var st = s.planState || {};
    var badge = document.getElementById('pBadge');
    var plan = document.getElementById('pPlan');
    var sub = document.getElementById('pSub');
    var count = document.getElementById('pCount');
    var run = document.getElementById('pRun');
    var checkout = document.getElementById('pCheckout');
    var loginRow = document.getElementById('pLoginRow');
    var logoutRow = document.getElementById('pLogoutRow');

    badge.textContent = !user ? 'ゲスト' : (vip ? '👑 有料' : '無料');
    badge.className = 'maa-badge' + (vip ? ' maa-badge--vip' : '');
    plan.textContent = !user ? 'ゲスト' : (vip ? '👑 有料プラン' : '無料プラン');

    if (!user) sub.textContent = 'ログインすると無料プランで1日' + s.limit + '人まで使えます';
    else if (st.pastDue) sub.textContent = '⚠ お支払いが確認できませんでした。カードを確認すると、そのまま続けられます';
    else if (st.cancelAtPeriodEnd) sub.textContent = '解約済み・' + dateLabel(st.periodEnd || s.renewAt) + 'まで使えます';
    else if (st.trial) sub.textContent = 'トライアル残り ' + Math.max(0, Math.ceil(((s.trialEndsAt || s.renewAt) - s.serverNow) / 86400000)) + '日（7日間無料）';
    else if (vip) sub.textContent = '次回更新 ' + dateLabel(s.renewAt || s.serverNow);
    else sub.textContent = '無料プラン：1日' + s.limit + '人まで';

    count.innerHTML = vip
      ? '<b>無制限</b><span>' + (s.setting.fmfmStopRule.stopWhenOverCount
        ? '停止条件まで あと ' + Math.max(0, s.setting.fmfmStopRule.countLimit - s.count) + ' 人' : '停止条件なし') + '</span>'
      : (s.atLimit
        ? '<b class="maa-bad">無料プランは1日' + s.limit + '人が上限になります</b><span>制限解除まで残り ' + s.remainText + '</span>'
        : '<b>無料プラン ' + s.count + ' / ' + s.limit + '人</b><span>制限解除まで残り ' + s.remainText + '</span>');

    run.textContent = s.run && s.run.running
      ? '実行中：' + (s.run.site || '') + '（' + new Date(s.run.startedAt).toLocaleTimeString('ja-JP') + '開始）'
      : '待機中（直近の停止理由：' + ((s.run && s.run.reason) || '—') + '）';

    checkout.style.display = vip ? 'none' : '';
    checkout.disabled = !user;
    loginRow.style.display = user ? 'none' : '';
    logoutRow.style.display = user ? '' : 'none';
  }

  document.addEventListener('click', async function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var id = btn.id;
    if (id) send({ type: 'analytics/track', n: 'popup_click', p: { button: id } });

    if (id === 'pDemo') {
      chrome.tabs.create({ url: chrome.runtime.getURL('pages/demo.html') });
    } else if (id === 'pGuide') {
      chrome.runtime.openOptionsPage();
    } else if (id === 'pPortal') {
      var r = await send({ type: 'billing/portal', source: 'panel_button' });
      if (!r.ok) alert(r.error || 'ポータルを開けませんでした');
    } else if (id === 'pCheckout') {
      var c = await send({ type: 'billing/checkout', source: 'panel_button', returnUrl: '' });
      if (!c.ok) alert(c.error || '決済ページを開けませんでした');
      refresh();
    } else if (id === 'pLogin') {
      var nick = document.getElementById('pNick').value;
      var l = await send({ type: 'auth/login', nickName: nick });
      if (!l.ok) alert(l.error || 'ログインできませんでした');
      refresh();
    } else if (id === 'pLogout') {
      await send({ type: 'auth/logout' });
      refresh();
    }
  });

  chrome.storage.onChanged.addListener(function (changes, area) {
    if (area !== 'local') return;
    if (changes.maaUser || changes.maaSubs || changes.maaGodmode || changes.maaCount || changes.maaRun) refresh();
  });

  send({ type: 'analytics/track', n: 'popup_open', p: {} });
  refresh();
  setInterval(refresh, 5000);
})();
