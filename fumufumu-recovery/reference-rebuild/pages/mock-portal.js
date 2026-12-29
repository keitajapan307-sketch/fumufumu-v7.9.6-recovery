/* MatchAuto Assistant — mock customer portal + test console. */
(function () {
  'use strict';

  var DAY = 86400000;
  var state = null;
  var clockOffset = 0;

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
    if (!t) return '—';
    var d = new Date(t);
    return d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' +
      d.toTimeString().slice(0, 8);
  }

  async function refresh() {
    var s = await send({ type: 'state/get', site: 'Pairs' });
    if (!s || s.serverNow === undefined) return;
    state = s;
    clockOffset = s.clockOffset || 0;
    render();
  }

  function render() {
    if (!state) return;
    var s = state;
    var st = s.planState || {};
    var badge = document.getElementById('ptBadge');
    badge.textContent = s.isVIP ? '👑 有料' : (s.user ? '無料' : 'ゲスト');
    badge.className = 'maa-badge' + (s.isVIP ? ' maa-badge--vip' : '');

    var rows = [
      ['プラン表示', s.planName],
      ['isVIP', String(s.isVIP)],
      ['isGod', String(s.isGod)],
      ['ユーザー', s.user ? s.user.nickName + ' (' + s.user.userId + ')' : '未ログイン'],
      ['サブスク件数', String((s.subs || []).length)],
      ['ステータス', (s.subs || []).map(function (x) { return x.status; }).join(', ') || '—'],
      ['期間終了', (s.subs || []).length ? dateLabel(s.subs[0].current_period_end) : '—'],
      ['解約予約', st.cancelAtPeriodEnd ? 'あり' : 'なし'],
      ['カウント', String(s.count) + ' / 無料上限 ' + s.limit],
      ['上限到達', String(s.atLimit)],
      ['停止条件到達', String(s.stopReached)],
      ['日付リセットまで', s.remainText],
      ['チェックアウト履歴', String(s.checkoutHistory || 0)],
      ['購入手続き中', s.pendingCheckout ? dateLabel(s.pendingCheckout) : '—'],
      ['ウェルカム', s.welcome ? dateLabel(s.welcome.at) : '—'],
      ['時計オフセット', (clockOffset / DAY).toFixed(2) + ' 日']
    ];
    document.getElementById('ptInfo').innerHTML = rows.map(function (r) {
      return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>';
    }).join('');

    document.getElementById('ptDump').textContent = JSON.stringify({
      clock: new Date(s.serverNow).toString(),
      offsetDays: +(clockOffset / DAY).toFixed(3),
      planName: s.planName,
      isVIP: s.isVIP,
      isGod: s.isGod,
      user: s.user,
      planState: st,
      subs: s.subs,
      count: s.count,
      limit: s.limit,
      atLimit: s.atLimit,
      stopReached: s.stopReached,
      pendingCheckout: s.pendingCheckout,
      welcome: s.welcome
    }, null, 1);

    renderEvents();
  }

  async function renderEvents() {
    var r = await send({ type: 'dev/events' });
    var el = document.getElementById('ptEvents');
    if (!r.ok) { el.textContent = '—'; return; }
    var events = [];
    (r.batches || []).forEach(function (b) {
      (b.events || []).forEach(function (e) { events.push({ doc: b, ev: e }); });
    });
    (r.queue || []).forEach(function (e) { events.push({ doc: null, ev: e }); });
    events.reverse();
    events = events.slice(0, 40);
    if (!events.length) { el.textContent = 'まだイベントなし'; return; }
    var html = '<table class="maa-table"><tr><th>plan</th><th>event</th><th>t</th><th>p</th></tr>';
    events.forEach(function (x) {
      var plan = (x.doc && x.doc.plan) || 'queue';
      html += '<tr><td><span class="maa-plan-chip p-' + esc(plan) + '">' + esc(plan) + '</span></td>' +
        '<td>' + esc(x.ev.n) + '</td><td>' + esc(x.ev.t) + '</td>' +
        '<td>' + esc(JSON.stringify(x.ev.p || {})) + '</td></tr>';
    });
    el.innerHTML = html + '</table>';
  }

  document.addEventListener('click', async function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;

    var sub = btn.getAttribute('data-sub');
    if (sub) {
      var r = await send({ type: 'billing/updateSubscription', action: sub });
      if (!r.ok) alert(r.error || '操作に失敗しました');
      refresh();
      return;
    }

    var preset = btn.getAttribute('data-preset');
    if (preset) {
      await send({ type: 'dev/presetSubs', preset: preset });
      refresh();
      return;
    }

    var clock = btn.getAttribute('data-clock');
    if (clock) {
      if (clock === 'd1') clockOffset += DAY;
      else if (clock === 'd7') clockOffset += 7 * DAY;
      else if (clock === 'rst') clockOffset = 0;
      else if (clock === 'mid') {
        var d = new Date(Date.now() + clockOffset);
        var next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 2).getTime();
        clockOffset = next - Date.now();
      }
      await send({ type: 'dev/setClock', offset: clockOffset });
      refresh();
      return;
    }

    var count = btn.getAttribute('data-count');
    if (count) {
      await send({ type: 'dev/setCount', count: Number(count) });
      refresh();
      return;
    }

    if (btn.id === 'ptGod') {
      await send({ type: 'dev/toggleGod' });
      refresh();
    } else if (btn.id === 'ptWipe') {
      if (!confirm('全状態（ユーザー・契約・カウント・イベント）を初期化しますか？')) return;
      clockOffset = 0;
      await send({ type: 'dev/wipe' });
      refresh();
    }
  });

  chrome.storage.onChanged.addListener(function (changes, area) {
    if (area !== 'local') return;
    if (changes.maaCount || changes.maaSubs || changes.maaUser || changes.maaGodmode || changes.maaRun) refresh();
  });

  refresh();
  setInterval(refresh, 2000);
})();
