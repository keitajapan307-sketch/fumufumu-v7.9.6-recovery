/* MatchAuto Assistant — guide (options page). */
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

  var TITLES = {
    1: 'この拡張について',
    2: '対応サイトと利用範囲',
    3: 'ログイン（ローカルモック）',
    4: 'デモサイトで試す',
    5: '👑 設定は有料プランの機能です',
    6: '習慣化：目標人数を決める'
  };

  async function refresh() {
    var s = await send({ type: 'state/get', site: 'Pairs' });
    if (s && s.serverNow !== undefined) {
      state = s;
      if (s.isVIP && s.onboarding && !s.onboarding.done) {
        await send({
          type: 'onboarding/set',
          value: { step: 6, done: true, coaching: false, completedAt: Date.now() }
        });
        await send({ type: 'analytics/track', n: 'tour_complete', p: { step: 'done' } });
        state = await send({ type: 'state/get', site: 'Pairs' });
      }
      render();
    }
  }

  function stepBody(i, s) {
    var user = s.user;
    var vip = s.isVIP;
    var onboarding = s.onboarding || { step: 1, done: false };
    var done = !!onboarding.done;

    if (i === 1) {
      return '<p>この拡張は、参照版 v7.9.6 の無料/有料の境界・上限・設定・計測の挙動を、外部通信なしで再現した独自実装デモです。' +
        'Google認証・Stripe決済・Firestore分析はモックに置き換えており、実在のサービスへ通信しません。</p>';
    }
    if (i === 2) {
      return '<p>対象は Pairs / with / Tinder / 東カレ の4サイトです。実サイトの自動操作は、DOM調査と利用規約の確認が完了するまで未実装です。' +
        'パネルの表示と、同梱のデモサイトでの一連の挙動を確認できます。</p>' +
        '<ul><li>Pairs・with・東カレ：足あと巡回</li><li>Tinder：スワイプ</li></ul>';
    }
    if (i === 3) {
      if (user) {
        return '<p>ログイン済み：<b>' + esc(user.nickName) + '</b>（ローカルアカウント）</p>' +
          '<p class="maa-tiny">原本は Google OAuth です。この再現版はニックネームだけでローカルアカウントを作ります。</p>';
      }
      return '<p>ニックネームを入力してローカルアカウントを作成します（外部通信なし）。</p>' +
        '<div class="maa-row"><input class="maa-input" id="gNick" maxlength="40" placeholder="ニックネーム" style="margin-top:0">' +
        '<button class="maa-btn maa-btn--primary" id="gLogin">ログイン</button></div>';
    }
    if (i === 4) {
      return '<p>デモサイトで「▶ 開始」を押すと、架空のプロフィールを順に訪問します。無料プランは1日' + s.limit +
        '人で停止し、アップセルが開きます。有料プランでは無制限に動き、設定が使えます。</p>' +
        '<p class="maa-tiny">訪問済みの管理・停止・unknown停止もデモサイトで確認できます。</p>';
    }
    if (i === 5) {
      if (vip) {
        return '<p>👑 有料プランが有効です。デモサイトのパネルから「⚙ 設定」を開くと、速度・止める条件・定期リロード等を変更できます。</p>';
      }
      return '<p>👑 設定は有料プランの機能です。無料プランで「⚙ 設定」を開くと、アップセルが表示されます。</p>' +
        '<div class="maa-row"><button class="maa-btn maa-btn--gold" id="gTrial">7日間 無料で試す</button></div>' +
        '<p class="maa-tiny">初回のみ・7日以内に解約すれば料金はかかりません</p>';
    }
    if (i === 6) {
      var goal = (onboarding.goal != null) ? onboarding.goal : 300;
      if (done || vip) {
        return '<p>🎉 有料プランが有効です。目標の' + goal + '人まで、毎日続けてみましょう。</p>' +
          '<p class="maa-tiny">オンボーディング完了（onboarding step: done）</p>';
      }
      var verb = s.site === 'Tinder' ? 'スワイプできます' : 'つけられます';
      return '<p>無料プランは1日' + s.limit + '人まで。目安の<b id="gGoalText">' + goal + '</b>人は有料プランで' + verb + '。</p>' +
        '<div class="maa-check">目標人数 <input type="number" id="gGoal" min="50" max="10000" step="50" value="' + goal + '"></div>' +
        '<div class="maa-row"><button class="maa-btn maa-btn--gold" id="gGuideCta">7日間 無料で試す</button>' +
        '<button class="maa-btn" id="gContinueFree">無料プランで続ける</button></div>' +
        '<p class="maa-tiny">初回のみ・7日以内に解約すれば料金はかかりません</p>';
    }
    return '';
  }

  function render() {
    if (!state) return;
    var s = state;
    var onboarding = s.onboarding || { step: 1, done: false };
    var step = Math.min(6, Math.max(1, onboarding.step || 1));
    var done = !!onboarding.done;

    var badge = document.getElementById('gBadge');
    badge.textContent = !s.user ? 'ゲスト' : (s.isVIP ? '👑 有料' : '無料');
    badge.className = 'maa-badge' + (s.isVIP ? ' maa-badge--vip' : '');

    var html = '';
    for (var i = 1; i <= 6; i++) {
      html += '<div class="maa-step' + (i === step ? ' is-current' : '') + ((i < step || done) ? ' is-done' : '') + '">' +
        '<div class="maa-step__head"><span class="maa-step__num">' + ((i < step || done) ? '✓' : i) + '</span>' +
        TITLES[i] + '</div>' + stepBody(i, s) + '</div>';
    }
    document.getElementById('gSteps').innerHTML = html;
    document.getElementById('gProgress').style.width = (done ? 100 : (step / 6) * 100) + '%';
    document.getElementById('gNext').textContent = step >= 6 ? '完了' : '次へ';
  }

  document.addEventListener('click', async function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var id = btn.id;

    if (id === 'gNext') {
      var step = Math.min(6, ((state.onboarding || {}).step || 1) + 1);
      await send({ type: 'onboarding/set', value: Object.assign({}, state.onboarding, { step: step }) });
      await send({ type: 'analytics/track', n: 'coach_step', p: { step: step } });
      refresh();
    } else if (id === 'gDemo') {
      chrome.tabs.create({ url: chrome.runtime.getURL('pages/demo.html') });
    } else if (id === 'gLogin') {
      var nick = document.getElementById('gNick').value;
      var r = await send({ type: 'auth/login', nickName: nick });
      if (!r.ok) alert(r.error || 'ログインできませんでした');
      refresh();
    } else if (id === 'gTrial' || id === 'gGuideCta') {
      var c = await send({ type: 'billing/checkout', source: 'guide', returnUrl: '' });
      if (!c.ok) alert(c.error || '決済ページを開けませんでした');
    } else if (id === 'gContinueFree') {
      await send({
        type: 'onboarding/set',
        value: Object.assign({}, state.onboarding, { step: 6, done: false, coaching: false, continuedAt: Date.now() })
      });
      refresh();
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'gGoal') {
      var t = document.getElementById('gGoalText');
      if (t) t.textContent = e.target.value;
      send({
        type: 'onboarding/set',
        value: Object.assign({}, state.onboarding, { goal: Number(e.target.value) || 0 })
      });
    }
  });

  chrome.storage.onChanged.addListener(function (changes, area) {
    if (area !== 'local') return;
    if (changes.maaUser || changes.maaSubs || changes.maaGodmode || changes.maaOnboarding) refresh();
  });

  send({ type: 'analytics/track', n: 'guide_view', p: {} });
  refresh();
  setInterval(refresh, 2000);
})();
