/*
 * MatchAuto Assistant — in-page panel (content script + extension pages).
 * Renders the free/VIP panel, upsell, settings, welcome and bonus modals,
 * and runs the automation loop through a site adapter.
 */
(function () {
  'use strict';

  var MAA = window.MAA || (window.MAA = {});
  var DAY = 86400000;

  var SITE_META = {
    Pairs: { action: '足あと', banner: '足あとつけ放題', upsell: ['⏱ 足あと速度', '⏹ 止める条件', '↻ 定期リロード'] },
    With: { action: '足あと', banner: '足あとつけ放題', upsell: ['⏱ 足あと速度', '⏹ 止める条件', '↻ 定期リロード'] },
    Tinder: { action: 'スワイプ', banner: 'スワイプし放題', upsell: ['⏱ スワイプ速度', '⏹ 止める条件', '💬 自動メッセージ'] },
    Tokare: { action: '足あと', banner: '足あとつけ放題', upsell: ['⏱ 足あと速度', '⏹ 止める条件', '♡ 自動いいね'] }
  };

  var ARTICLES = [
    { id: 'app', title: 'アプリ攻略編　いいねが増える', url: 'https://note.com/fmfmkun_match/n/nf9cd17370dfb' },
    { id: 'msg', title: 'メッセ攻略編　メッセージが続く', url: 'https://note.com/fmfmkun_match/n/n7289692e7382' },
    { id: 'date', title: 'デート攻略編　次につながる', url: 'https://note.com/fmfmkun_match/n/ne98e14416e29' }
  ];

  function send(msg) {
    return new Promise(function (resolve) {
      try {
        chrome.runtime.sendMessage(msg, function (res) {
          resolve(res && res.ok !== undefined ? res : (res || { ok: false, error: '応答がありません' }));
        });
      } catch (e) {
        resolve({ ok: false, error: String(e) });
      }
    });
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function hms(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor((s % 3600) / 60)) + ':' + pad(s % 60);
  }

  function dayKey(t) {
    var d = new Date(t);
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function remainNow(offset) {
    var t = Date.now() + (offset || 0);
    var d = new Date(t);
    var next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
    return Math.max(0, next - t);
  }

  function dateLabel(t) {
    var d = new Date(t);
    return d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate();
  }

  function daysLeft(t, now) {
    if (t == null) return 0;
    return Math.max(0, Math.ceil((t - now) / DAY));
  }

  /* ------------------------------------------------------------------ */

  function Panel(opts) {
    this.site = opts.site || 'Pairs';
    this.adapter = opts.adapter || { supported: false, reason: 'このサイトは未対応です' };
    this.root = opts.root;
    this.collapsed = !!opts.collapsed;
    this.collapsible = !!opts.collapsible;
    this.state = null;
    this.running = false;
    this.gen = 0;
    this.modal = null;
    this.msg = { text: 'ボタンを押して動かしてください。「⚙ 設定」は無料だとアップセルが開きます。', kind: 'info' };
    this.busy = false;
    this.upsellSource = 'panel_button';
    this._welcomeShown = false;
    this._day = null;
  }

  Panel.prototype.init = async function () {
    var self = this;
    await this.refresh();
    this.render();
    this.root.addEventListener('click', function (e) { self.onClick(e); });
    this.root.addEventListener('input', function (e) { self.onInput(e); });
    setInterval(function () { self.tick(); }, 250);
    if (chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener(function (changes, area) {
        if (area !== 'local') return;
        var keys = ['maaCount', 'maaRun', 'maaUser', 'maaSubs', 'maaGodmode', 'maaSettings', 'maaWelcome', 'maaLastDay', 'maaLastPlan'];
        for (var i = 0; i < keys.length; i++) {
          if (changes[keys[i]]) {
            self.refresh().then(function () { self.render(); });
            return;
          }
        }
      });
    }
    window.addEventListener('pagehide', function () {
      if (self.running) {
        self.running = false;
        self.gen++;
        send({ type: 'run/stop', reason: 'page_leave', site: self.site });
      }
    });
    send({ type: 'analytics/track', n: 'panel_view', p: { vip: !!(this.state && this.state.isVIP) }, a: this.site });
    if (this.state && this.state.atLimit && !this.state.isVIP && Math.random() < 0.33) {
      var self = this;
      setTimeout(function () { self.openUpsell('auto_at_limit'); }, 500);
    }
  };

  Panel.prototype.setSite = async function (site) {
    this.site = site;
    await this.refresh();
    this.render();
  };

  Panel.prototype.refresh = async function () {
    var s = await send({ type: 'state/get', site: this.site });
    if (!s || s.serverNow === undefined) return;
    this.state = s;
    if (s.welcome && !this._welcomeShown) {
      if (s.serverNow - s.welcome.at < DAY) {
        this.modal = 'welcome';
        this._welcomeShown = true;
      }
      send({ type: 'billing/welcomeShown' });
    }
  };

  Panel.prototype.tick = function () {
    if (!this.state) return;
    var el = this.root.querySelector('[data-remain]');
    if (el) el.textContent = hms(remainNow(this.state.clockOffset));
    var day = dayKey(Date.now() + (this.state.clockOffset || 0));
    if (this._day && day !== this._day) {
      var self = this;
      this.refresh().then(function () { self.render(); });
    }
    this._day = day;
  };

  Panel.prototype.say = function (text, kind) {
    this.msg = { text: text, kind: kind || 'info' };
    this.render();
  };

  /* ------------------------------------------------------------------ */
  /* Render                                                             */
  /* ------------------------------------------------------------------ */

  Panel.prototype.render = function () {
    if (!this.state) return;
    if (this.collapsed && !this.modal) {
      this.root.innerHTML = '<button class="maa-launcher" data-act="toggle" title="MatchAuto Assistant">MAA</button>';
      return;
    }
    var s = this.state;
    var meta = SITE_META[this.site] || SITE_META.Pairs;
    var st = s.planState || {};
    var vip = s.isVIP;
    var user = s.user;
    var stopRule = s.setting.fmfmStopRule || { stopWhenOverCount: false, countLimit: 0 };
    var total = vip ? (stopRule.stopWhenOverCount ? stopRule.countLimit : 0) : s.limit;
    var pct = total ? Math.min(100, s.count / total * 100) : 0;

    var badge = !user ? 'ゲスト' : (vip ? '👑 有料' : '無料');
    var badgeClass = vip ? ' maa-badge--vip' : '';
    var planLabel;
    if (!user) planLabel = 'ゲスト';
    else if (vip) planLabel = this.site === 'Tokare' ? '✓ 有料プラン' : '👑 有料プラン';
    else planLabel = '無料プラン';

    var sub;
    if (!user) {
      sub = '<div class="maa-sub">ログインすると無料プランで1日' + s.limit + '人まで使えます</div>';
    } else if (st.pastDue) {
      sub = '<div class="maa-sub maa-sub--warn">⚠ お支払いが確認できませんでした。カードを確認すると、そのまま続けられます</div>';
    } else if (st.cancelAtPeriodEnd && (st.periodEnd || s.renewAt)) {
      sub = '<div class="maa-sub">解約済み・' + dateLabel(st.periodEnd || s.renewAt) + 'まで使えます</div>';
    } else if (st.trial) {
      sub = '<div class="maa-sub">トライアル残り ' + daysLeft(s.trialEndsAt || s.renewAt, s.serverNow) + '日（7日間無料）</div>';
    } else if (vip && this.site === 'Tokare') {
      sub = '<div class="maa-sub">' + dateLabel(s.renewAt || s.serverNow) + 'まで</div>';
    } else if (vip) {
      sub = '<div class="maa-sub">次回更新 ' + dateLabel(s.renewAt || s.serverNow) + '</div>';
    } else {
      sub = '<div class="maa-sub">無料プラン：1日' + s.limit + '人まで</div>';
    }

    var acctBtn;
    if (this.busy) {
      acctBtn = '<button class="maa-btn maa-btn--gold" disabled>準備中...</button>';
    } else if (!user) {
      acctBtn = '<button class="maa-btn maa-btn--gold" data-act="login">ログイン（ローカル）</button>';
    } else if (st.pastDue) {
      acctBtn = '<button class="maa-btn maa-btn--warn" data-act="portal" data-source="account_menu">カードを確認・変更する</button>';
    } else if (st.cancelAtPeriodEnd) {
      acctBtn = '<button class="maa-btn" data-act="portal" data-source="account_menu">契約内容の確認・再開</button>';
    } else if (vip) {
      acctBtn = '<button class="maa-btn" data-act="portal" data-source="account_menu">契約内容の確認・解約</button>';
    } else if (this.site === 'Tokare') {
      acctBtn = '<button class="maa-btn maa-btn--gold" data-act="checkout" data-source="' +
        (s.atLimit ? 'tokare_tab_limit' : 'tokare_tab') + '">' +
        (s.atLimit ? '👑 無制限にする' : '👑 有料にする') + '</button>';
    } else {
      acctBtn = '<button class="maa-btn maa-btn--gold" data-act="checkout" data-source="account_menu">有料プランに申し込む</button>';
    }

    var pastDue = st.pastDue
      ? '<div class="maa-pastdue"><div class="maa-pastdue__t">' +
        (this.site === 'Tokare' ? '⚠ お支払いを確認' : '⚠ お支払いを確認してください') + '</div>' +
        (this.site === 'Tokare' ? '' : '<div class="maa-pastdue__s">カードを確認すると、そのまま続けられます</div>') +
        '<button class="maa-btn maa-btn--warn" data-act="portal" data-source="past_due_panel">カードの確認へ</button></div>'
      : '';

    var small;
    if (this.site === 'Tokare') small = vip ? '人' : '/ 50';
    else if (vip) small = stopRule.stopWhenOverCount ? 'あと ' + Math.max(0, total - s.count) + ' 人' : '∞';
    else small = '/ ' + s.limit + '人';

    var statusHtml;
    if (vip) {
      statusHtml = '<b>無制限</b><span>' + (stopRule.stopWhenOverCount
        ? '停止条件まで あと ' + Math.max(0, total - s.count) + ' 人' : '停止条件なし') + '</span>';
    } else if (this.site === 'Tokare') {
      statusHtml = s.atLimit
        ? '<b class="maa-bad">無料プランは1日50人が上限になります</b><span>制限解除まで残り <span data-remain>' + hms(s.remainMs) + '</span></span>'
        : '<b>' + s.count + ' / 50</b><span>制限解除まで残り <span data-remain>' + hms(s.remainMs) + '</span></span>';
    } else if (s.atLimit) {
      statusHtml = '<b class="maa-bad">無料プランは1日' + s.limit + '人が上限になります</b>' +
        '<span>制限解除まで残り <span data-remain>' + hms(s.remainMs) + '</span></span>';
    } else {
      statusHtml = '<b>無料プラン ' + s.count + ' / ' + s.limit + '人</b>' +
        '<span>制限解除まで残り <span data-remain>' + hms(s.remainMs) + '</span></span>';
    }

    var resetBtn = '<button class="maa-btn" data-act="reset" ' + (vip && !this.running ? '' : 'disabled') +
      ' title="有料プランのみリセットできます">↻ リセット</button>';

    var banner = '';
    if (!vip) {
      banner = '<div class="maa-vipbanner">' +
        '<div class="maa-vipbanner__k">1日' + s.limit + '人では足りないあなたへ！</div>' +
        '<div class="maa-vipbanner__t">今日から' + meta.banner + 'で <span>マッチ数アップ</span></div>' +
        '<div class="maa-vipbanner__price">👑 有料プラン ¥1,188/月<small>7日以内に解約すれば無料</small></div>' +
        '<ul>' +
        '<li>' + meta.action + '無制限 — 制限なくアプローチでき、マッチの可能性が広がります。</li>' +
        '<li>⏱ ' + meta.action + 'を送るスピードを調整可能</li>' +
        '<li>⏹ ' + meta.action + '数を指定して自動で実行</li>' +
        (this.site === 'Tokare'
          ? '<li>♡ 足あとと一緒に「いいね」も自動で送信</li>'
          : '<li>↻ 画面をリロードしてアクティブな相手に自動アプローチ</li>') +
        '</ul>' +
        '<button class="maa-btn maa-btn--gold maa-btn--block" data-act="upsell" data-source="vip_banner:panel">有料プランの詳細を見る</button>' +
        '<div class="maa-vipbanner__note">7日以内に解約すれば料金はかかりません！(初回のお客様限定になります)</div>' +
        '</div>';
    }

    var html = '<div class="maa-panel" data-site="' + esc(this.site) + '">' +
      '<div class="maa-panel__head">' +
      '<div class="maa-brand">MatchAuto Assistant <span class="maa-brand__ver">v' + esc(s.version) + '</span>' +
      '<span class="maa-brand__site">' + esc(this.site) + '</span></div>' +
      '<div class="maa-head__right"><span class="maa-badge' + badgeClass + '">' + badge + '</span>' +
      (this.collapsible ? '<button class="maa-iconbtn" data-act="collapse" title="閉じる">×</button>' : '') +
      '</div></div>' +

      '<div class="maa-card maa-acct">' +
      '<div class="maa-acct__row"><div><div class="maa-label">現在のプラン</div>' +
      '<div class="maa-acct__plan">' + planLabel + '</div></div>' +
      '<button class="maa-iconbtn" data-act="bonus" title="特典">🎁</button></div>' +
      sub + '<div class="maa-acct__btn">' + acctBtn + '</div>' +
      (user ? '<button class="maa-linkbtn" data-act="logout">ログアウト</button>' : '') +
      '</div>' +

      pastDue +

      '<div class="maa-card">' +
      '<div class="maa-label">足あとカウント（4アプリ合算）</div>' +
      '<div class="maa-count">' +
      '<div class="maa-ring' + (vip ? ' maa-ring--vip' : '') + '" style="--p:' + pct + '">' +
      '<div class="maa-ring__in"><b>' + s.count + '</b><small>' + small + '</small></div></div>' +
      '<div class="maa-meta">' + statusHtml + '</div></div></div>' +

      '<div class="maa-grid3">' +
      '<button class="maa-btn maa-btn--primary" data-act="start" ' + (this.running ? 'disabled' : '') + '>▶ 開始</button>' +
      '<button class="maa-btn" data-act="stop" ' + (this.running ? '' : 'disabled') + '>⏹ 停止</button>' +
      '<button class="maa-btn" data-act="settings">⚙ 設定</button>' +
      '</div>' +
      '<div class="maa-grid3">' + resetBtn +
      '<button class="maa-btn" data-act="account">👑 プラン</button>' +
      '<button class="maa-btn" data-act="bonus">🎁 特典</button>' +
      '</div>' +

      '<div class="maa-msg maa-msg--' + (this.msg.kind || 'info') + '">' + esc(this.msg.text) + '</div>' +
      banner +
      '</div>';

    var modals = '';
    if (this.modal === 'upsell') modals += '<div class="maa-modal">' + this.upsellHtml() + '</div>';
    if (this.modal === 'welcome') modals += '<div class="maa-modal">' + this.welcomeHtml() + '</div>';
    if (this.modal === 'settings') modals += '<div class="maa-modal">' + this.settingsHtml() + '</div>';
    if (this.modal === 'bonus') modals += '<div class="maa-modal">' + this.bonusHtml() + '</div>';
    if (this.modal === 'login') modals += '<div class="maa-modal">' + this.loginHtml() + '</div>';

    this.root.innerHTML = html + modals;
  };

  /* ------------------------------------------------------------------ */
  /* Modals                                                             */
  /* ------------------------------------------------------------------ */

  Panel.prototype.upsellHtml = function () {
    var meta = SITE_META[this.site] || SITE_META.Pairs;
    return '<div class="maa-modal__box">' +
      '<h3>有料プランへのアップグレードが必要です</h3>' +
      '<p>これは、有料プランでのみ使用可能な設定画面です。アプリの裏側を知り尽くした MatchAuto Assistant が、あなたの効率的なマッチングをサポートします。</p>' +
      '<ul>' + meta.upsell.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<p class="maa-tiny">source: <code>' + esc(this.upsellSource) + '</code></p>' +
      '<div class="maa-row">' +
      '<button class="maa-btn maa-btn--gold" data-act="upsellPay" ' + (this.busy ? 'disabled' : '') + '>' +
      (this.busy ? '決済ページを準備中...' : '有料プランに申し込む') + '</button>' +
      '<button class="maa-btn" data-act="closeModal">あとで</button></div>' +
      '<p class="maa-tiny">初回のみ 7日間無料でお試しいただけます</p>' +
      '</div>';
  };

  Panel.prototype.welcomeHtml = function () {
    var meta = SITE_META[this.site] || SITE_META.Pairs;
    var trial = !!(this.state.planState && this.state.planState.trial);
    return '<div class="maa-modal__box maa-welcome">' +
      '<div class="maa-welcome__emoji">🎉</div>' +
      '<h3>有料プランへようこそ！</h3>' +
      '<p>' + meta.action + 'が無制限になりました</p>' +
      (trial ? '<p class="maa-warn-text">7日以内に解約すれば料金はかかりません</p>' : '') +
      '<h4>📅 まずは1ヶ月、毎日続けてみよう</h4>' +
      '<div class="maa-week"><div class="is-now"></div><div></div><div></div><div></div></div>' +
      '<p class="maa-tiny">今日がスタート！</p>' +
      '<h4>🎁 有料プランの特典</h4>' +
      '<p>出会いからデートまでの攻略記事3本を読めます。あとからでも、アイコンの左の 🎁 から開けます</p>' +
      '<div class="maa-row">' +
      '<button class="maa-btn maa-btn--primary" data-act="closeModal">OK、さっそくはじめる</button>' +
      '<button class="maa-btn" data-act="welcomeSettings">設定を見る（スピード・止める人数）</button></div>' +
      '</div>';
  };

  Panel.prototype.settingsHtml = function () {
    var s = this.state.setting;
    var sp = s.fmfmSpeed;
    var sr = s.fmfmStopRule;
    var reload = (s.pairsFmfmRule && s.pairsFmfmRule.reload) || (s.withFmfmRule && s.withFmfmRule.reload) || null;

    function rangeRow(id, label, value) {
      return '<div class="maa-range"><span>' + label + '</span>' +
        '<input type="range" id="' + id + '" min="0.1" max="10" step="0.1" value="' + value + '">' +
        '<b id="' + id + 'V">' + value + '</b></div>';
    }

    var h = '<div class="maa-modal__box"><h3>設定 <span class="maa-pill">' + esc(this.site) + ' / VIP</span></h3>';
    h += '<h4>⏱ ' + (this.site === 'Tinder' ? 'スワイプ速度' : '足あと速度') + '（秒）</h4>';
    h += rangeRow('maaMin', 'min', sp.min);
    h += rangeRow('maaMax', 'max', sp.max);
    h += '<h4>⏹ 止める条件</h4>';
    h += '<label class="maa-check"><input type="checkbox" id="maaStop" ' + (sr.stopWhenOverCount ? 'checked' : '') +
      '> 人数で止める <input type="number" id="maaStopN" min="100" max="10000" step="100" value="' + sr.countLimit + '"></label>';
    if (reload) {
      h += '<h4>↻ 定期リロード</h4>';
      h += '<label class="maa-check"><input type="checkbox" id="maaRel" ' + (reload.enable ? 'checked' : '') +
        '> リロードする <input type="number" id="maaRelN" min="100" max="5000" step="100" value="' + reload.count + '"></label>';
    }
    if (this.site === 'Tinder') {
      var tr = s.tinderSwipeRule || {};
      h += '<h4>💬 自動メッセージ</h4>';
      h += '<label class="maa-check"><input type="checkbox" id="maaAutoMsg" ' + (s.autoMessage ? 'checked' : '') +
        '> 自動メッセージを送る</label>';
      h += '<textarea id="maaMsgText" maxlength="200" placeholder="はじめまして！">' + esc(s.message || '') + '</textarea>';
      h += '<h4>🙃 スワイプ条件</h4>';
      h += '<label class="maa-check"><input type="checkbox" id="maaNopeBot" ' + (tr.nopeBot ? 'checked' : '') + '> ボットを弾く</label>';
      h += '<label class="maa-check">ランダムNope率 <input type="number" id="maaNopeRandom" min="0" max="100" step="1" value="' +
        (tr.nopeRandomPercentage == null ? 5 : tr.nopeRandomPercentage) + '"> %</label>';
    }
    if (this.site === 'Tokare') {
      h += '<h4>♡ 自動いいね</h4>';
      h += '<label class="maa-check"><input type="checkbox" id="maaAutoLike" ' +
        (((s.tokareFmfmRule || {}).autoLike) ? 'checked' : '') + '> 足あとと一緒に「いいね」を送る</label>';
    }
    h += '<div class="maa-row"><button class="maa-btn maa-btn--primary" data-act="saveSetting">保存</button>' +
      '<button class="maa-btn" data-act="closeModal">閉じる</button></div>';
    h += '<p class="maa-tiny">保存で setting_save {speedMin,speedMax,stop,stopCount,reload,reloadCount,autoLike}。' +
      'この再現版では全サイトの設定を storage.local に保存します（原本は Tokare のみ local、他は Firestore）。</p>';
    return h + '</div>';
  };

  Panel.prototype.bonusHtml = function () {
    var vip = this.state.isVIP;
    var h = '<div class="maa-modal__box maa-bonus"><h3>🎁 有料プランの特典</h3>' +
      '<p class="maa-tiny">出会いからデートまでの攻略記事3本。' + (vip ? '' : '※無料プランでは読めません（購入後解禁）') + '</p>';
    ARTICLES.forEach(function (a) {
      h += '<a class="maa-bonus__item" href="' + a.url + '" target="_blank" rel="noopener" data-act="note" data-article="' + a.id + '">' +
        '<b>' + esc(a.title) + '</b><small>' + esc(a.url) + '</small></a>';
    });
    h += '<div class="maa-row">' +
      (vip ? '' : '<button class="maa-btn maa-btn--gold" data-act="checkout" data-source="panel_button">有料プランに申し込む</button>') +
      '<button class="maa-btn maa-btn--primary" data-act="closeModal">閉じる</button></div></div>';
    return h;
  };

  Panel.prototype.loginHtml = function () {
    return '<div class="maa-modal__box"><h3>ログイン（ローカルモック）</h3>' +
      '<p class="maa-tiny">原本は Google OAuth を使います。この再現版は外部通信なしのローカルアカウントです。</p>' +
      '<input id="maaNick" class="maa-input" maxlength="40" placeholder="ニックネーム">' +
      '<div class="maa-row"><button class="maa-btn maa-btn--primary" data-act="doLogin">ログイン</button>' +
      '<button class="maa-btn" data-act="closeModal">キャンセル</button></div></div>';
  };

  /* ------------------------------------------------------------------ */
  /* Events                                                             */
  /* ------------------------------------------------------------------ */

  Panel.prototype.onClick = function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    var src = el.getAttribute('data-source');

    switch (act) {
      case 'toggle': this.collapsed = false; this.render(); break;
      case 'collapse': this.collapsed = true; this.modal = null; this.render(); break;
      case 'start': this.startRun(); break;
      case 'stop': this.stopRun('manual'); break;
      case 'settings': this.openSettings(); break;
      case 'reset': this.resetCount(); break;
      case 'upsell': this.openUpsell(src || 'panel_button'); break;
      case 'upsellPay': this.upsellPay(); break;
      case 'checkout': this.checkout(src || 'panel_button'); break;
      case 'portal': this.portal(src || 'account_menu'); break;
      case 'account': this.accountAction(); break;
      case 'bonus': this.openBonus(); break;
      case 'note':
        send({
          type: 'analytics/track', n: 'bonus_note_click',
          p: { article: el.getAttribute('data-article'), source: 'bonus_box' }, a: this.site
        });
        break;
      case 'closeModal': this.modal = null; this.render(); break;
      case 'welcomeSettings': this.modal = null; this.openSettings(); break;
      case 'saveSetting': this.saveSetting(); break;
      case 'login': this.modal = 'login'; this.render(); break;
      case 'doLogin': this.doLogin(); break;
      case 'logout': this.logout(); break;
    }
  };

  Panel.prototype.onInput = function (e) {
    var el = e.target;
    if (el.id === 'maaMin' || el.id === 'maaMax') {
      var v = document.getElementById(el.id + 'V');
      if (v) v.textContent = el.value;
    }
  };

  /* ------------------------------------------------------------------ */
  /* Actions                                                            */
  /* ------------------------------------------------------------------ */

  Panel.prototype.openUpsell = function (source) {
    this.upsellSource = source || 'panel_button';
    this.modal = 'upsell';
    if (!this.state.isVIP) {
      send({ type: 'analytics/track', n: 'upsell_view', p: { source: this.upsellSource }, a: this.site });
    }
    this.render();
  };

  Panel.prototype.openSettings = function () {
    send({ type: 'analytics/track', n: 'setting_open', p: { vip: !!this.state.isVIP, tour: false }, a: this.site });
    if (!this.state.isVIP) {
      this.openUpsell('setting_upsell');
      return;
    }
    this.modal = 'settings';
    this.render();
  };

  Panel.prototype.openBonus = function () {
    send({ type: 'analytics/track', n: 'bonus_box_open', p: {}, a: this.site });
    this.modal = 'bonus';
    this.render();
  };

  Panel.prototype.accountAction = function () {
    send({ type: 'analytics/track', n: 'account_menu_open', p: {}, a: this.site });
    if (!this.state.user) { this.modal = 'login'; this.render(); return; }
    if (this.state.planState.pastDue) { this.portal('account_menu'); return; }
    if (!this.state.isVIP) { this.checkout('account_menu'); return; }
    this.portal('account_menu');
  };

  Panel.prototype.checkout = async function (source) {
    if (!this.state.user) { this.modal = 'login'; this.render(); return; }
    this.busy = true;
    this.modal = null;
    this.render();
    send({ type: 'analytics/track', n: 'checkout_click', p: { source: source }, a: this.site });
    var r = await send({ type: 'billing/checkout', source: source, returnUrl: location.href });
    this.busy = false;
    if (!r.ok) this.say(r.error || '決済ページを開けませんでした', 'warn');
    else if (r.alreadySubscribed) this.say('すでに有料プランが有効です。ポータルを開きました', 'info');
    else this.say('決済ページを開きました。完了するとパネルに反映されます', 'info');
    this.render();
  };

  Panel.prototype.upsellPay = async function () {
    if (this.busy) return;
    var src = this.upsellSource;
    this.busy = true;
    this.render();
    await sleep(420);
    await this.checkout(src);
  };

  Panel.prototype.portal = async function (source) {
    if (!this.state.user) { this.modal = 'login'; this.render(); return; }
    var r = await send({ type: 'billing/portal', source: source || 'account_menu' });
    if (!r.ok) this.say(r.error || 'ポータルを開けませんでした', 'warn');
    else this.say('契約管理ページを開きました', 'info');
    this.render();
  };

  Panel.prototype.resetCount = async function () {
    var r = await send({ type: 'count/reset' });
    if (!r.ok) this.say(r.error, 'warn');
    else { this.say('カウントをリセットしました', 'ok'); await this.refresh(); }
    this.render();
  };

  Panel.prototype.doLogin = async function () {
    var input = document.getElementById('maaNick');
    var r = await send({ type: 'auth/login', nickName: input ? input.value : '' });
    if (!r.ok) { this.say(r.error || 'ログインできませんでした', 'warn'); return; }
    this.modal = null;
    this.say('ログインしました（ローカルモック）', 'ok');
    await this.refresh();
    this.render();
  };

  Panel.prototype.logout = async function () {
    await send({ type: 'auth/logout' });
    this.say('ログアウトしました', 'info');
    await this.refresh();
    this.render();
  };

  Panel.prototype.saveSetting = async function () {
    var s = this.state.setting;
    var min = parseFloat(document.getElementById('maaMin').value);
    var max = parseFloat(document.getElementById('maaMax').value);
    var stop = document.getElementById('maaStop').checked;
    var stopN = parseInt(document.getElementById('maaStopN').value, 10);
    var patch = {
      fmfmSpeed: { min: min, max: max },
      fmfmStopRule: { stopWhenOverCount: stop, countLimit: stopN }
    };
    if (s.pairsFmfmRule || s.withFmfmRule) {
      var key = s.pairsFmfmRule ? 'pairsFmfmRule' : 'withFmfmRule';
      patch[key] = {
        reload: {
          enable: document.getElementById('maaRel').checked,
          count: parseInt(document.getElementById('maaRelN').value, 10)
        }
      };
    }
    if (this.site === 'Tinder') {
      patch.autoMessage = document.getElementById('maaAutoMsg').checked;
      patch.message = document.getElementById('maaMsgText').value;
      patch.tinderSwipeRule = {
        nopeBot: document.getElementById('maaNopeBot').checked,
        nopeRandomPercentage: parseInt(document.getElementById('maaNopeRandom').value, 10)
      };
    }
    if (this.site === 'Tokare') {
      patch.tokareFmfmRule = { autoLike: document.getElementById('maaAutoLike').checked };
    }
    var r = await send({ type: 'data/setSetting', site: this.site, patch: patch });
    if (!r.ok) { this.say(r.error, 'warn'); return; }
    this.modal = null;
    this.say('設定を保存しました', 'ok');
    await this.refresh();
    this.render();
  };

  /* ------------------------------------------------------------------ */
  /* Run loop                                                           */
  /* ------------------------------------------------------------------ */

  Panel.prototype.interval = function () {
    var s = this.state.setting;
    var base = (s.fmfmInterval || 0.8) * 1000;
    if (s.fmfmRandom) base = base * (0.5 + Math.random());
    return Math.max(300, base);
  };

  Panel.prototype.startRun = async function () {
    if (this.running) return;
    if (!this.state.user) { this.modal = 'login'; this.render(); return; }
    if (!this.adapter.supported) {
      this.say(this.adapter.reason || 'このサイトは未対応です', 'warn');
      send({ type: 'analytics/track', n: 'warning', p: { reason: 'unsupported_site' }, a: this.site });
      return;
    }
    var r = await send({ type: 'run/start', site: this.site });
    if (!r.ok && r.atLimit) {
      this.say('無料会員の上限に達しました', 'warn');
      this.openUpsell('start_at_limit');
      return;
    }
    if (!r.ok) { this.say(r.error || '開始できませんでした', 'warn'); return; }

    this.running = true;
    var gen = ++this.gen;
    this.say(this.site === 'Tinder' ? 'スワイプしています…' : '足あとを送っています…', 'info');
    this.render();

    while (this.running && gen === this.gen) {
      var step;
      try {
        step = await this.adapter.step();
      } catch (err) {
        step = { ok: false, reason: 'unknown', message: '画面遷移を確認できず停止しました' };
      }
      if (!step || !step.ok) {
        await this.stopRun((step && step.reason) || 'unknown', (step && step.message) || '画面遷移を確認できず停止しました');
        break;
      }
      if (step.done) {
        await this.stopRun('auto', 'すべての候補に足あとを送りました');
        break;
      }
      var p = await send({ type: 'run/progress', site: this.site });
      if (!p.ok && p.limitReached) {
        await this.stopRun('free_limit', '無料会員の上限に達しました');
        this.afterFreeLimit();
        break;
      }
      if (p.stopReached) {
        await this.stopRun('auto', '停止条件に達したため自動停止しました');
        break;
      }
      await sleep(this.interval());
    }
  };

  Panel.prototype.stopRun = async function (reason, message) {
    if (reason === 'manual' && !this.running) { this.say('停止中です'); return; }
    var wasRunning = this.running;
    this.running = false;
    this.gen++;
    if (wasRunning) {
      await send({ type: 'run/stop', reason: reason || 'manual', site: this.site });
    }
    var text = message || (reason === 'free_limit'
      ? '無料会員の上限に達しました'
      : reason === 'manual' ? '手動停止しました' : '停止しました');
    this.say(text, reason === 'free_limit' ? 'warn' : 'info');
    await this.refresh();
    this.render();
  };

  Panel.prototype.afterFreeLimit = function () {
    var self = this;
    setTimeout(function () {
      if (!self.state.isVIP) {
        self.openUpsell(Math.random() < 0.33 ? 'auto_at_limit' : 'stop_at_limit');
      }
    }, 600);
  };

  MAA.Panel = Panel;
  MAA.send = send;
})();
