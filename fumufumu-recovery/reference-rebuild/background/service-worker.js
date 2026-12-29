/*
 * MatchAuto Assistant — background service worker.
 * Owns: local auth mock, subscription/plan state, daily count + limit, mock billing,
 * settings persistence, analytics queue. No network access at all.
 */
importScripts('../lib/plan.js', '../lib/settings.js', '../lib/events.js');

(function () {
  'use strict';

  var PLAN = globalThis.MAAPlan;
  var SET = globalThis.MAASettings;
  var EV = globalThis.MAAEvents;
  var DAY = 86400000;
  var VERSION = '1.1.0';
  var SITES = SET.sites;
  var PRICE_ID = 'price_1QdnPNGIUrncLaaa8IPUXSwG';
  var TAX_RATE_ID = 'txr_1L4a1lGIUrncLaaaI5Q6RkXo';
  var REFERENCE_SITE = 'https://fmfmkun.com'; // display only, never requested

  var storage = chrome.storage.local;
  var clockOffset = 0;
  var refreshInterval = null;
  var flushTimer = null;

  function now() { return Date.now() + clockOffset; }
  function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      var v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  async function get(key, fallback) {
    var o = await storage.get(key);
    if (Array.isArray(key)) return o;
    return o[key] === undefined ? fallback : o[key];
  }

  async function set(obj) { await storage.set(obj); }

  /* ------------------------------------------------------------------ */
  /* Plan / user                                                        */
  /* ------------------------------------------------------------------ */

  async function currentPlan() {
    var user = await get('maaUser', null);
    if (!user) return 'guest';
    var subs = await get('maaSubs', []);
    var god = await get('maaGodmode', null);
    return PLAN.planName(subs, !!(god && god.isGod), now());
  }

  async function refreshPlan() {
    var plan = await currentPlan();
    var last = await get('maaLastPlan', 'guest');
    if (plan !== last) {
      await set({ maaLastPlan: plan });
      if (last !== 'guest' && plan !== 'guest') {
        await track('plan_change', { from: last, to: plan }, null);
      }
    }
    return plan;
  }

  async function ensureDayReset() {
    var day = PLAN.dayKey(now());
    var last = await get('maaLastDay', null);
    if (last === day) return false;
    var plan = await currentPlan();
    var vip = plan !== 'guest' && plan !== 'free';
    if (last != null && !vip) {
      var count = await get('maaCount', 0);
      if (count !== 0) await set({ maaCount: 0 });
    }
    await set({ maaLastDay: day });
    return true;
  }

  async function getState(site) {
    await ensureDayReset();
    site = SITES.indexOf(site) >= 0 ? site : 'Pairs';

    var user = await get('maaUser', null);
    var subs = await get('maaSubs', []);
    var god = await get('maaGodmode', null);
    var count = await get('maaCount', 0);
    var settings = (await get('maaSettings', null)) || SET.defaults();
    var run = await get('maaRun', null);
    var pending = await get('maaPendingCheckout', null);
    var welcome = await get('maaWelcome', null);
    var onboarding = await get('maaOnboarding', null);
    var checkoutHistory = await get('maaCheckoutHistory', 0);

    var isGod = !!(god && god.isGod === true);
    var st = PLAN.subState(PLAN.activeSubs(subs, now()));
    var vip = !!user && (st.active || isGod);
    var plan = user ? PLAN.planName(subs, isGod, now()) : 'guest';
    var setting = settings[site] || SET.defaults()[site];
    var limit = SET.freeLimit(site, setting);
    var atLimit = !vip && count >= limit;
    var stopRule = setting.fmfmStopRule || { stopWhenOverCount: false, countLimit: 0 };
    var stopReached = vip && !!stopRule.stopWhenOverCount && count >= stopRule.countLimit;
    var active = PLAN.activeSubs(subs, now());
    var ends = active.map(function (s) { return PLAN.ms(s.current_period_end); }).filter(function (v) { return v != null; });
    var trialSub = active.filter(function (s) { return s.status === 'trialing'; })[0];
    var remainMs = PLAN.remainToMidnight(now());

    return {
      serverNow: now(),
      clockOffset: clockOffset,
      version: VERSION,
      user: user ? {
        nickName: user.nickName,
        userId: user.uid,
        profileImage: user.profileImage || null,
        email: user.email || null,
        isVIP: vip,
        isCancancelAtPeriodEnd: st.cancelAtPeriodEnd, // reference spelling kept on purpose
        periodEnd: st.periodEnd || null,
        isTrial: st.trial,
        isPastDue: !!st.pastDue
      } : null,
      planName: plan,
      isVIP: vip,
      isGod: isGod,
      planState: st,
      subs: subs,
      count: count,
      limit: limit,
      atLimit: atLimit,
      stopReached: stopReached,
      remainMs: remainMs,
      remainText: PLAN.hhmmss(remainMs),
      site: site,
      setting: setting,
      settings: settings,
      run: run,
      pendingCheckout: pending,
      welcome: welcome,
      onboarding: onboarding,
      checkoutHistory: checkoutHistory,
      renewAt: ends.length ? Math.max.apply(null, ends) : null,
      trialEndsAt: trialSub ? PLAN.ms(trialSub.current_period_end) : null
    };
  }

  async function publicUser() {
    var s = await getState('Pairs');
    return s.user;
  }

  /* ------------------------------------------------------------------ */
  /* Auth (local mock; the reference uses Google OAuth)                 */
  /* ------------------------------------------------------------------ */

  async function login(msg) {
    await track('login_click', {}, null);
    var nick = String((msg && msg.nickName) || '').trim().slice(0, 40) || 'ローカルユーザー';
    var uid = 'local-' + Math.random().toString(36).slice(2, 10);
    var god = await get('maaGodmode', null);
    await set({
      maaUser: { uid: uid, nickName: nick, profileImage: null, email: null, createdAt: now() },
      maaGodmode: god || { isGod: false, message: new Date(now()).toISOString() }
    });
    await refreshPlan();
    await track('login_success', { plan: 'free' }, null);
    return { ok: true, user: await publicUser() };
  }

  async function logout() {
    await track('logout', {}, null);
    await set({ maaUser: null });
    await refreshPlan();
    return { ok: true };
  }

  /* ------------------------------------------------------------------ */
  /* Count / run                                                        */
  /* ------------------------------------------------------------------ */

  async function runStart(site) {
    var snap = await getState(site);
    if (!snap.user) return { ok: false, error: 'ログインしてください' };
    if (snap.atLimit) return { ok: false, atLimit: true, count: snap.count, limit: snap.limit };
    var gen = (snap.run && snap.run.generation) || 0;
    await set({ maaRun: { running: true, site: snap.site, startedAt: now(), generation: gen + 1 } });
    await track('run_start', { site: snap.site }, snap.site);
    return { ok: true, state: await getState(site) };
  }

  async function runProgress(site, inc) {
    var run = await get('maaRun', null);
    if (!run || !run.running) return { ok: false, error: '実行中ではありません' };
    var before = await getState(site);
    if (before.atLimit) return { ok: false, limitReached: true, count: before.count };
    var count = before.count + (inc || 1);
    await set({ maaCount: count });
    var after = await getState(site);
    if (after.atLimit && !before.atLimit) {
      await track('free_limit_reached', { count: count }, site);
    }
    return {
      ok: true,
      count: after.count,
      limitReached: after.atLimit,
      stopReached: after.stopReached,
      atLimit: after.atLimit
    };
  }

  async function runStop(reason, site) {
    var run = await get('maaRun', null);
    var wasRunning = !!(run && run.running);
    if (wasRunning) {
      await set({ maaRun: Object.assign({}, run, { running: false, stoppedAt: now(), reason: reason || 'manual' }) });
      await track('run_stop', { reason: reason || 'manual' }, site || run.site);
    }
    return { ok: true, wasRunning: wasRunning };
  }

  async function resetCount() {
    var run = await get('maaRun', null);
    if (run && run.running) return { ok: false, error: '動作中はカウントをリセットできません。' };
    var snap = await getState('Pairs');
    if (!snap.isVIP) return { ok: false, error: '有料プランのみカウントをリセットできます。' };
    await set({ maaCount: 0 });
    return { ok: true, count: 0 };
  }

  /* ------------------------------------------------------------------ */
  /* Billing (mock Stripe Checkout / Customer Portal)                   */
  /* ------------------------------------------------------------------ */

  function sanitizeReturnUrl(url) {
    try {
      var u = new URL(url);
      if (u.protocol !== 'https:') throw new Error('not https');
      var hosts = ['pairs.lv', 'with.is', 'tinder.com', 'tokyo-calendar-date.jp'];
      var ok = hosts.some(function (h) { return u.hostname === h || u.hostname.endsWith('.' + h); });
      return ok ? u.href : REFERENCE_SITE + '/vip';
    } catch (e) {
      return REFERENCE_SITE + '/vip';
    }
  }

  async function openPage(path) {
    await chrome.tabs.create({ url: chrome.runtime.getURL(path), active: true });
  }

  function stopRefreshPolling() {
    if (refreshInterval) {
      clearInterval(refreshInterval);
      refreshInterval = null;
    }
  }

  function scheduleRefreshPolling() {
    if (refreshInterval) return;
    var started = Date.now();
    refreshInterval = setInterval(async function () {
      var done = await refreshUserNow();
      if (done) return;
      if (Date.now() - started > 15 * 60 * 1000) stopRefreshPolling();
    }, 5000);
  }

  /** Called by the 5s poll and by the mock checkout page (same as the focus refresh). */
  async function refreshUserNow() {
    var pending = await get('maaPendingCheckout', null);
    if (pending != null && now() - pending >= DAY) {
      await set({ maaPendingCheckout: null });
      pending = null;
    }
    var subs = await get('maaSubs', []);
    var st = PLAN.subState(PLAN.activeSubs(subs, now()));
    if (!st.active) return false;
    if (pending != null && now() - pending < DAY) {
      await set({ maaPendingCheckout: null, maaWelcome: { at: now(), trial: !!st.trial } });
      await track('purchase_welcome_view', { trial: !!st.trial }, null);
    }
    stopRefreshPolling();
    return true;
  }

  async function checkout(msg) {
    var source = (msg && msg.source) || 'unknown';
    var returnUrl = sanitizeReturnUrl((msg && msg.returnUrl) || '');
    var user = await get('maaUser', null);
    if (!user) return { ok: false, error: 'ログインしてください' };

    var subs = await get('maaSubs', []);
    var st = PLAN.subState(PLAN.activeSubs(subs, now()));
    if (st.active) {
      await openPage('pages/mock-portal.html?source=' + encodeURIComponent(source));
      await track('portal_open', { source: source }, null);
      return { ok: true, alreadySubscribed: true };
    }

    var history = await get('maaCheckoutHistory', 0);
    var trial = history === 0;
    await set({ maaCheckoutHistory: history + 1, maaPendingCheckout: now() });
    await openPage('pages/mock-checkout.html?source=' + encodeURIComponent(source) +
      '&trial=' + (trial ? 1 : 0) + '&returnUrl=' + encodeURIComponent(returnUrl));
    await track('checkout_open', { source: source, trial: trial }, null);
    scheduleRefreshPolling();
    return { ok: true, trial: trial };
  }

  async function portal(msg) {
    var source = (msg && msg.source) || 'unknown';
    var user = await get('maaUser', null);
    if (!user) return { ok: false, error: 'ログインしてください' };
    await openPage('pages/mock-portal.html?source=' + encodeURIComponent(source));
    await track('portal_open', { source: source }, null);
    return { ok: true };
  }

  async function mockCheckoutComplete(msg) {
    var user = await get('maaUser', null);
    if (!user) return { ok: false, error: 'ログインしてください' };
    var subs = await get('maaSubs', []);
    var st = PLAN.subState(PLAN.activeSubs(subs, now()));
    if (st.active) return { ok: false, error: 'すでに有料プランが有効です' };

    var trial = !!(msg && msg.trial);
    var doc = {
      id: 'sub_mock_' + Math.random().toString(36).slice(2, 8),
      status: trial ? 'trialing' : 'active',
      current_period_end: now() + (trial ? 7 : 30) * DAY,
      cancel_at_period_end: false,
      cancel_at: null,
      price: PRICE_ID,
      tax_rate: TAX_RATE_ID,
      created: now()
    };
    await set({ maaSubs: [doc] });
    await refreshPlan();
    await refreshUserNow();
    return { ok: true, state: await getState('Pairs') };
  }

  async function updateSubscription(msg) {
    var user = await get('maaUser', null);
    if (!user) return { ok: false, error: 'ログインしてください' };
    var action = msg && msg.action;
    var subs = await get('maaSubs', []);

    if (action === 'god') {
      var g = await get('maaGodmode', null);
      var next = !(g && g.isGod);
      await set({ maaGodmode: { isGod: next, message: (g && g.message) || new Date(now()).toISOString() } });
      await refreshPlan();
      return { ok: true, state: await getState('Pairs') };
    }

    if (action === 'cancel') {
      if (!subs.length) return { ok: false, error: '契約がありません' };
      subs = subs.map(function (s) { return Object.assign({}, s, { cancel_at_period_end: true, cancel_at: null }); });
    } else if (action === 'resume') {
      subs = subs.map(function (s) { return Object.assign({}, s, { cancel_at_period_end: false, cancel_at: null }); });
    } else if (action === 'card') {
      subs = subs.map(function (s) {
        return s.status === 'past_due'
          ? Object.assign({}, s, { status: 'active', cancel_at_period_end: false, cancel_at: null, current_period_end: now() + 30 * DAY })
          : s;
      });
    } else if (action === 'wipe') {
      subs = [];
    } else if (action === 'preset') {
      var p = msg.preset;
      if (p === 'trial') subs = [{ status: 'trialing', current_period_end: now() + 7 * DAY, cancel_at_period_end: false, cancel_at: null }];
      else if (p === 'active') subs = [{ status: 'active', current_period_end: now() + 30 * DAY, cancel_at_period_end: false, cancel_at: null }];
      else if (p === 'cancelend') subs = [{ status: 'active', current_period_end: now() + 30 * DAY, cancel_at_period_end: true, cancel_at: null }];
      else if (p === 'pastdue') subs = [{ status: 'past_due', current_period_end: now() + 30 * DAY, cancel_at_period_end: false, cancel_at: null }];
      else if (p === 'none') subs = [];
      else return { ok: false, error: '不明なプリセットです' };
    } else {
      return { ok: false, error: '不明な操作です' };
    }

    await set({ maaSubs: subs });
    await refreshPlan();
    return { ok: true, state: await getState('Pairs') };
  }

  /* ------------------------------------------------------------------ */
  /* Settings                                                           */
  /* ------------------------------------------------------------------ */

  async function setSetting(site, patch) {
    if (SITES.indexOf(site) < 0) return { ok: false, error: '不明なサイトです' };
    var snap = await getState(site);
    if (!snap.isVIP) return { ok: false, error: '有料プランでのみ設定を保存できます' };
    var all = (await get('maaSettings', null)) || SET.defaults();
    var current = all[site] || SET.defaults()[site];
    var v = SET.validatePatch(site, patch, current);
    if (!v.ok) return { ok: false, error: v.error };
    all[site] = v.value;
    await set({ maaSettings: all });

    var s = v.value;
    var reload = (s.pairsFmfmRule && s.pairsFmfmRule.reload) || (s.withFmfmRule && s.withFmfmRule.reload) || null;
    await track('setting_save', {
      speedMin: s.fmfmSpeed.min,
      speedMax: s.fmfmSpeed.max,
      stop: s.fmfmStopRule.stopWhenOverCount,
      stopCount: s.fmfmStopRule.countLimit,
      reload: reload ? !!reload.enable : false,
      reloadCount: reload ? reload.count : null,
      autoLike: !!(s.tokareFmfmRule && s.tokareFmfmRule.autoLike)
    }, site);
    return { ok: true, setting: s };
  }

  /* ------------------------------------------------------------------ */
  /* Analytics                                                          */
  /* ------------------------------------------------------------------ */

  async function track(name, payload, app) {
    if (EV.NAMES.indexOf(name) < 0) return;
    var ev = { n: name, t: PLAN.hhmmss(PLAN.timeOfDay(now())) };
    if (app) ev.a = app;
    var shaped = EV.shape(payload);
    if (shaped) ev.p = shaped;

    var queue = await get('maaAnalyticsQueue', []);
    queue.push(ev);
    if (queue.length > 500) queue.splice(0, queue.length - 500);
    await set({ maaAnalyticsQueue: queue });

    var last = await get('maaAnalyticsLastFlush', 0);
    if (queue.length >= 20 || now() - last > 60000) await flushAnalytics();
    else scheduleFlush();
  }

  function scheduleFlush() {
    if (flushTimer) clearTimeout(flushTimer);
    flushTimer = setTimeout(function () {
      flushTimer = null;
      flushAnalytics();
    }, 20000);
  }

  async function flushAnalytics() {
    var queue = await get('maaAnalyticsQueue', []);
    if (!queue.length) {
      await set({ maaAnalyticsLastFlush: now() });
      return;
    }
    var meta = await get('maaAnalyticsMeta', null);
    if (!meta) {
      meta = { iid: uuid(), installedAt: now() };
      await set({ maaAnalyticsMeta: meta });
    }
    var user = await get('maaUser', null);
    var doc = {
      iid: meta.iid,
      uid: user ? user.uid : null,
      v: VERSION,
      plan: await currentPlan(),
      day: PLAN.jstDay(now()),
      createdAt: new Date(now()).toISOString(),
      expireAt: new Date(now() + 400 * DAY).toISOString(),
      events: queue
    };
    var batches = await get('maaAnalyticsBatches', []);
    batches.push(doc);
    if (batches.length > 50) batches.shift();
    await set({ maaAnalyticsBatches: batches, maaAnalyticsQueue: [], maaAnalyticsLastFlush: now(), maaAnalyticsMeta: meta });
  }

  /* ------------------------------------------------------------------ */
  /* Message router                                                     */
  /* ------------------------------------------------------------------ */

  async function handle(msg) {
    var type = msg && msg.type;
    switch (type) {
      case 'state/get': return await getState(msg.site);
      case 'auth/login': return await login(msg);
      case 'auth/logout': return await logout();
      case 'billing/checkout': return await checkout(msg);
      case 'billing/portal': return await portal(msg);
      case 'billing/updateSubscription': return await updateSubscription(msg);
      case 'billing/mockCheckoutComplete': return await mockCheckoutComplete(msg);
      case 'billing/welcomeShown':
        await set({ maaWelcome: null });
        return { ok: true };
      case 'data/setSetting': return await setSetting(msg.site, msg.patch);
      case 'data/getSetting': {
        var all = (await get('maaSettings', null)) || SET.defaults();
        return { ok: true, setting: all[msg.site] || SET.defaults()[msg.site] };
      }
      case 'run/start': return await runStart(msg.site);
      case 'run/stop': return await runStop(msg.reason, msg.site);
      case 'run/progress': return await runProgress(msg.site, msg.inc);
      case 'count/reset': return await resetCount();
      case 'analytics/track':
        await track(msg.n, msg.p, msg.a);
        return { ok: true };
      case 'onboarding/openGuide':
        await track('guide_view', {}, null);
        chrome.runtime.openOptionsPage();
        return { ok: true };
      case 'onboarding/set':
        await set({ maaOnboarding: msg.value });
        return { ok: true };
      case 'dev/setClock':
        clockOffset = Number(msg.offset) || 0;
        await set({ maaClockOffset: clockOffset });
        return { ok: true, now: now() };
      case 'dev/setCount':
        await set({ maaCount: Number(msg.count) || 0 });
        return await getState(msg.site || 'Pairs');
      case 'dev/presetSubs':
        return await updateSubscription({ action: 'preset', preset: msg.preset });
      case 'dev/toggleGod':
        return await updateSubscription({ action: 'god' });
      case 'dev/wipe':
        await set({
          maaUser: null, maaSubs: [], maaGodmode: null, maaCount: 0, maaPendingCheckout: null,
          maaCheckoutHistory: 0, maaWelcome: null, maaRun: null, maaLastPlan: 'guest', maaLastDay: null,
          maaAnalyticsQueue: [], maaAnalyticsBatches: [], maaAnalyticsLastFlush: 0
        });
        return { ok: true, state: await getState('Pairs') };
      case 'dev/events':
        return { ok: true, batches: await get('maaAnalyticsBatches', []), queue: await get('maaAnalyticsQueue', []) };
      case 'dev/flush':
        await flushAnalytics();
        return { ok: true };
      default:
        return { ok: false, error: 'unknown message: ' + type };
    }
  }

  chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
    if (!msg || !msg.type) return;
    Promise.resolve(handle(msg, sender)).then(function (res) {
      sendResponse(res || { ok: true });
    }).catch(function (err) {
      sendResponse({ ok: false, error: String((err && err.message) || err) });
    });
    return true;
  });

  chrome.runtime.onInstalled.addListener(async function (details) {
    var meta = await get('maaAnalyticsMeta', null);
    if (!meta) await set({ maaAnalyticsMeta: { iid: uuid(), installedAt: now() } });
    await set({ maaLastPlan: await currentPlan() });
    await track(details.reason === 'install' ? 'install' : 'update', { reason: details.reason }, null);
  });

  chrome.runtime.onStartup.addListener(async function () {
    clockOffset = Number(await get('maaClockOffset', 0)) || 0;
  });

  get('maaClockOffset', 0).then(function (v) { clockOffset = Number(v) || 0; });

  globalThis.__MAA_BACKGROUND__ = {
    handle: handle,
    getState: getState,
    refreshUserNow: refreshUserNow,
    flushAnalytics: flushAnalytics,
    track: track,
    _now: now
  };
})();
