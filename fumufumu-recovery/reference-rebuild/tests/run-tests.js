/*
 * MatchAuto Assistant — acceptance tests for the background logic.
 * Run: node tests/run-tests.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DAY = 86400000;

let passed = 0;
let failed = 0;

function assert(cond, name, detail) {
  if (cond) {
    passed++;
    console.log('  PASS  ' + name);
  } else {
    failed++;
    console.log('  FAIL  ' + name + (detail ? '  -> ' + JSON.stringify(detail) : ''));
  }
}

function eq(actual, expected, name) {
  assert(JSON.stringify(actual) === JSON.stringify(expected), name, { actual, expected });
}

/* ------------------------------------------------------------------ */
/* Fake chrome                                                        */
/* ------------------------------------------------------------------ */

const store = new Map();
const createdTabs = [];
const intervals = [];

const chrome = {
  storage: {
    local: {
      get: async (keys) => {
        const out = {};
        const list = Array.isArray(keys) ? keys : [keys];
        for (const k of list) if (store.has(k)) out[k] = structuredClone(store.get(k));
        return out;
      },
      set: async (obj) => {
        for (const [k, v] of Object.entries(obj)) store.set(k, structuredClone(v));
      }
    },
    onChanged: { addListener() {} }
  },
  runtime: {
    getURL: (p) => 'chrome-extension://test/' + p,
    sendMessage: async () => ({}),
    onMessage: { addListener() {} },
    onInstalled: { addListener() {} },
    onStartup: { addListener() {} },
    openOptionsPage() {}
  },
  tabs: {
    create: async (o) => { createdTabs.push(o.url); }
  }
};

const context = vm.createContext({
  chrome,
  console,
  Date, Math, JSON, Object, Array, String, Number, Boolean, isFinite, parseInt, parseFloat,
  Intl, Promise, Map, Set, URL, Error, encodeURIComponent, decodeURIComponent,
  setTimeout: () => 1,
  clearTimeout: () => {},
  setInterval: (fn) => { intervals.push(fn); return 1; },
  clearInterval: () => {}
});
context.globalThis = context;
context.importScripts = (...files) => {
  for (const f of files) {
    const code = fs.readFileSync(path.join(ROOT, 'background', f), 'utf8');
    vm.runInContext(code, context, { filename: f });
  }
};

vm.runInContext(
  fs.readFileSync(path.join(ROOT, 'background/service-worker.js'), 'utf8'),
  context,
  { filename: 'service-worker.js' }
);

const bg = context.__MAA_BACKGROUND__;

function handle(type, extra) {
  return bg.handle(Object.assign({ type }, extra || {}));
}

function allEvents() {
  const batches = store.get('maaAnalyticsBatches') || [];
  const queue = store.get('maaAnalyticsQueue') || [];
  const out = [];
  batches.forEach((b) => (b.events || []).forEach((e) => out.push(e)));
  queue.forEach((e) => out.push(e));
  return out;
}

function hasEvent(name, pred) {
  return allEvents().some((e) => e.n === name && (!pred || pred(e)));
}

async function resetAll() {
  await handle('dev/setClock', { offset: 0 });
  await handle('dev/wipe');
  createdTabs.length = 0;
}

/* ------------------------------------------------------------------ */
/* 1. Plan state machine (pure functions)                              */
/* ------------------------------------------------------------------ */

console.log('\n[1] plan.js subState / planName');

const plan = require('../lib/plan.js');

const now = 1700000000000;
eq(plan.subState([]), { active: false, cancelAtPeriodEnd: false, trial: false }, 'no subs -> inactive');
eq(plan.subState([{ status: 'active', current_period_end: now + DAY }]).active, true, 'active sub -> active');
eq(plan.subState([{ status: 'trialing', current_period_end: now + DAY }]).trial, true, 'trialing -> trial');
eq(plan.subState([{ status: 'past_due', current_period_end: now + DAY }]).pastDue, true, 'past_due only -> pastDue');
eq(plan.subState([{ status: 'past_due', current_period_end: now + DAY }, { status: 'active', current_period_end: now + DAY }]).pastDue, undefined, 'active + past_due -> no pastDue flag');
eq(plan.subState([{ status: 'active', current_period_end: now + DAY, cancel_at_period_end: true }]).cancelAtPeriodEnd, true, 'cancel flag -> cancelAtPeriodEnd');
eq(plan.subState([{ status: 'active', current_period_end: now + DAY, cancel_at: now + 2 * DAY }]).periodEnd, now + 2 * DAY, 'cancel_at sets periodEnd');
eq(plan.planName([{ status: 'trialing', current_period_end: now + DAY }], false, now), 'trial', 'planName trial');
eq(plan.planName([{ status: 'active', current_period_end: now + DAY, cancel_at_period_end: true }], false, now), 'canceled', 'planName canceled');
eq(plan.planName([{ status: 'active', current_period_end: now + DAY }], false, now), 'vip', 'planName vip');
eq(plan.planName([], false, now), 'free', 'planName free');
eq(plan.planName([], true, now), 'vip', 'planName godmode');
eq(plan.planName([{ status: 'active', current_period_end: now - DAY }], false, now), 'free', 'expired sub -> free');
eq(plan.activeSubs([{ status: 'canceled', current_period_end: now + DAY }], now).length, 0, 'canceled excluded');

/* ------------------------------------------------------------------ */
/* 2. Guest / login / free limit                                       */
/* ------------------------------------------------------------------ */

(async () => {
  console.log('\n[2] guest, login and the 50/day limit');
  await resetAll();

  let s = await bg.getState('Pairs');
  eq(s.planName, 'guest', 'initial plan is guest');
  eq(s.isVIP, false, 'guest is not VIP');
  eq(s.limit, 50, 'free limit is 50');
  eq(s.count, 0, 'count starts at 0');

  let login = await handle('auth/login', { nickName: 'テスト太郎' });
  eq(login.ok, true, 'login ok');
  s = await bg.getState('Pairs');
  eq(s.planName, 'free', 'after login plan is free');
  eq(s.user.nickName, 'テスト太郎', 'nickName kept');
  eq(s.user.isVIP, false, 'user.isVIP false');
  assert(hasEvent('login_success'), 'login_success tracked');

  await handle('dev/setCount', { count: 49 });
  s = await bg.getState('Pairs');
  eq(s.atLimit, false, '49 is below the limit');

  const start = await handle('run/start', { site: 'Pairs' });
  eq(start.ok, true, 'run/start ok at 49');
  const prog = await handle('run/progress', { site: 'Pairs' });
  eq(prog.ok, true, 'progress ok');
  eq(prog.count, 50, 'count becomes 50');
  eq(prog.limitReached, true, 'limitReached at 50');
  assert(hasEvent('free_limit_reached'), 'free_limit_reached tracked');

  const startAtLimit = await handle('run/start', { site: 'Pairs' });
  eq(startAtLimit.ok, false, 'run/start refused at limit');
  eq(startAtLimit.atLimit, true, 'atLimit flag returned');

  await handle('run/stop', { reason: 'free_limit', site: 'Pairs' });
  assert(hasEvent('run_stop', (e) => e.p && e.p.reason === 'free_limit'), 'run_stop reason free_limit');

  /* ------------------------------------------------------------------ */
  /* 3. Checkout / trial / welcome                                      */
  /* ------------------------------------------------------------------ */

  console.log('\n[3] checkout, trial and the welcome screen');
  await resetAll();
  await handle('auth/login', { nickName: '課金テスト' });

  const co = await handle('billing/checkout', { source: 'panel_button', returnUrl: 'https://pairs.lv/search' });
  eq(co.ok, true, 'checkout ok');
  eq(co.trial, true, 'first checkout is a trial');
  eq(createdTabs.length, 1, 'one tab opened');
  assert(createdTabs[0].includes('mock-checkout.html'), 'mock checkout tab opened');
  assert(createdTabs[0].includes('trial=1'), 'trial=1 passed to checkout page');
  s = await bg.getState('Pairs');
  eq(s.pendingCheckout !== null, true, 'fmfmPendingCheckout set');
  eq(s.checkoutHistory, 1, 'checkout history incremented');
  assert(hasEvent('checkout_open', (e) => e.p.trial === true && e.p.source === 'panel_button'), 'checkout_open tracked');

  const done = await handle('billing/mockCheckoutComplete', { trial: true });
  eq(done.ok, true, 'mock checkout completion ok');
  s = await bg.getState('Pairs');
  eq(s.isVIP, true, 'isVIP after checkout');
  eq(s.planName, 'trial', 'plan is trial');
  eq(s.subs[0].status, 'trialing', 'subscription status trialing');
  eq(s.welcome !== null, true, 'welcome flag set');
  assert(hasEvent('purchase_welcome_view', (e) => e.p.trial === true), 'purchase_welcome_view tracked');
  eq((await bg.getState('Pairs')).pendingCheckout, null, 'pending cleared');

  await handle('billing/welcomeShown');
  s = await bg.getState('Pairs');
  eq(s.welcome, null, 'welcome cleared after shown');
  await bg.refreshUserNow();
  s = await bg.getState('Pairs');
  eq(s.welcome, null, 'welcome is not re-created');

  /* second checkout is not a trial */
  await handle('dev/presetSubs', { preset: 'none' });
  const co2 = await handle('billing/checkout', { source: 'account_menu', returnUrl: 'https://pairs.lv/search' });
  eq(co2.trial, false, 'second checkout is not a trial');
  assert(createdTabs[createdTabs.length - 1].includes('trial=0'), 'trial=0 passed');

  /* already subscribed -> portal */
  await handle('dev/presetSubs', { preset: 'active' });
  const historyBefore = (await bg.getState('Pairs')).checkoutHistory;
  const co3 = await handle('billing/checkout', { source: 'account_menu', returnUrl: '' });
  eq(co3.alreadySubscribed, true, 'already subscribed routes to portal');
  assert(createdTabs[createdTabs.length - 1].includes('mock-portal.html'), 'portal tab opened');
  eq((await bg.getState('Pairs')).checkoutHistory, historyBefore, 'history not incremented');

  /* ------------------------------------------------------------------ */
  /* 4. Portal states                                                   */
  /* ------------------------------------------------------------------ */

  console.log('\n[4] cancel / resume / past_due / godmode');
  await resetAll();
  await handle('auth/login', { nickName: '契約テスト' });
  await handle('dev/presetSubs', { preset: 'trial' });

  let r = await handle('billing/updateSubscription', { action: 'cancel' });
  eq(r.ok, true, 'cancel ok');
  s = await bg.getState('Pairs');
  eq(s.planName, 'canceled', 'plan canceled');
  eq(s.planState.cancelAtPeriodEnd, true, 'cancelAtPeriodEnd true');
  assert(s.planState.periodEnd > 0, 'periodEnd set');
  assert(hasEvent('plan_change', (e) => e.p.from === 'trial' && e.p.to === 'canceled'), 'plan_change trial -> canceled');

  await handle('billing/updateSubscription', { action: 'resume' });
  s = await bg.getState('Pairs');
  eq(s.planName, 'trial', 'resume restores trial');
  eq(s.planState.cancelAtPeriodEnd, false, 'cancel flag cleared');

  await handle('dev/presetSubs', { preset: 'pastdue' });
  s = await bg.getState('Pairs');
  eq(s.planName, 'vip', 'past_due still counts as vip');
  eq(s.user.isPastDue, true, 'user.isPastDue true');
  await handle('billing/updateSubscription', { action: 'card' });
  s = await bg.getState('Pairs');
  eq(s.user.isPastDue, false, 'card update clears past_due');
  eq(s.subs[0].status, 'active', 'status active after card update');

  await handle('dev/presetSubs', { preset: 'none' });
  await handle('dev/toggleGod');
  s = await bg.getState('Pairs');
  eq(s.isGod, true, 'isGod true');
  eq(s.isVIP, true, 'godmode grants VIP');
  eq(s.planName, 'vip', 'plan vip with godmode');
  await handle('dev/toggleGod');
  s = await bg.getState('Pairs');
  eq(s.isGod, false, 'godmode off');

  /* ------------------------------------------------------------------ */
  /* 5. Daily reset and VIP behaviour                                   */
  /* ------------------------------------------------------------------ */

  console.log('\n[5] daily reset (free only) and VIP unlimited');
  await resetAll();
  await handle('auth/login', { nickName: '日付テスト' });
  await handle('dev/setCount', { count: 30 });

  let st = await bg.getState('Pairs');
  const baseOffset = st.clockOffset;
  await handle('dev/setClock', { offset: baseOffset + DAY });
  st = await bg.getState('Pairs');
  eq(st.count, 0, 'free count resets at date change');

  await handle('dev/setClock', { offset: 0 });
  await handle('dev/presetSubs', { preset: 'active' });
  await handle('dev/setCount', { count: 30 });
  st = await bg.getState('Pairs');
  const vipOffset = st.clockOffset;
  await handle('dev/setClock', { offset: vipOffset + DAY });
  st = await bg.getState('Pairs');
  eq(st.count, 30, 'VIP count is not reset automatically');
  eq(st.atLimit, false, 'VIP is never at the free limit');

  await handle('dev/setClock', { offset: 0 });
  const reset = await handle('count/reset');
  eq(reset.ok, true, 'VIP can reset the count');
  eq((await bg.getState('Pairs')).count, 0, 'count is 0 after reset');

  await handle('dev/presetSubs', { preset: 'none' });
  const resetFree = await handle('count/reset');
  eq(resetFree.ok, false, 'free cannot reset');

  /* ------------------------------------------------------------------ */
  /* 6. Settings                                                        */
  /* ------------------------------------------------------------------ */

  console.log('\n[6] settings validation');
  await resetAll();
  await handle('auth/login', { nickName: '設定テスト' });
  await handle('dev/presetSubs', { preset: 'active' });

  let bad = await handle('data/setSetting', {
    site: 'Pairs',
    patch: { fmfmSpeed: { min: 2, max: 1 } }
  });
  eq(bad.ok, false, 'min > max rejected');

  bad = await handle('data/setSetting', {
    site: 'Pairs',
    patch: { fmfmStopRule: { stopWhenOverCount: true, countLimit: 50 } }
  });
  eq(bad.ok, false, 'stop count below 100 rejected');

  const good = await handle('data/setSetting', {
    site: 'Pairs',
    patch: {
      fmfmSpeed: { min: 0.6, max: 1.4 },
      fmfmStopRule: { stopWhenOverCount: true, countLimit: 1200 },
      pairsFmfmRule: { reload: { enable: false, count: 800 } }
    }
  });
  eq(good.ok, true, 'valid patch saved');
  eq(good.setting.fmfmSpeed.min, 0.6, 'speed min saved');
  eq(good.setting.fmfmStopRule.countLimit, 1200, 'stop count saved');
  eq(good.setting.pairsFmfmRule.reload.enable, false, 'reload flag saved');
  assert(hasEvent('setting_save'), 'setting_save tracked');

  const tokare = await bg.getState('Tokare');
  eq(tokare.limit, 50, 'Tokare free limit fixed at 50');

  const tokareSave = await handle('data/setSetting', {
    site: 'Tokare',
    patch: { tokareFmfmRule: { autoLike: true }, fmfmStopRule: { stopWhenOverCount: true, countLimit: 1000 } }
  });
  eq(tokareSave.ok, true, 'Tokare settings saved');
  eq((await bg.getState('Tokare')).setting.tokareFmfmRule.autoLike, true, 'Tokare autoLike saved');

  const tinderBad = await handle('data/setSetting', {
    site: 'Tinder',
    patch: { tinderSwipeRule: { nopeRandomPercentage: 101 } }
  });
  eq(tinderBad.ok, false, 'nope rate above 100 rejected');

  /* ------------------------------------------------------------------ */
  /* 7. Analytics shaping and batching                                  */
  /* ------------------------------------------------------------------ */

  console.log('\n[7] analytics shaping');
  await resetAll();
  await handle('auth/login', { nickName: '計測テスト' });

  await bg.track('not_an_event', { x: 1 });
  eq(hasEvent('not_an_event'), false, 'unknown event ignored');

  const payload = { long: 'x'.repeat(120), num: 1.234567 };
  for (let i = 0; i < 15; i++) payload['k' + i] = i;
  await bg.track('upsell_view', payload, 'Pairs');
  let ev = allEvents().filter((e) => e.n === 'upsell_view').pop();
  eq(Object.keys(ev.p).length <= 12, true, 'payload capped at 12 keys');
  eq(ev.p.long.length, 80, 'string cut to 80 chars');
  eq(ev.p.num, 1.23, 'number rounded to 2 decimals');
  eq(ev.a, 'Pairs', 'app name attached');
  assert(/^\d\d:\d\d:\d\d$/.test(ev.t), 'event time is HH:MM:SS');

  await bg.flushAnalytics();
  const batches = store.get('maaAnalyticsBatches') || [];
  assert(batches.length >= 1, 'batch flushed');
  const doc = batches[batches.length - 1];
  assert(doc.iid && doc.iid.length === 36, 'install id present');
  eq(doc.plan, 'free', 'batch plan free');
  assert(doc.expireAt, 'expireAt present');
  const days400 = (new Date(doc.expireAt) - new Date(doc.createdAt)) / DAY;
  eq(Math.round(days400), 400, 'expireAt is +400 days');
  assert(/^\d{4}-\d{2}-\d{2}$/.test(doc.day), 'JST day formatted');

  /* ------------------------------------------------------------------ */
  /* 8. Run guards                                                      */
  /* ------------------------------------------------------------------ */

  console.log('\n[8] run guards');
  await resetAll();
  await handle('auth/login', { nickName: '実行テスト' });

  const noRun = await handle('run/progress', { site: 'Pairs' });
  eq(noRun.ok, false, 'progress refused when not running');

  const start2 = await handle('run/start', { site: 'Pairs' });
  eq(start2.ok, true, 'start ok');
  const runningReset = await handle('count/reset');
  eq(runningReset.ok, false, 'reset refused while running');
  await handle('run/stop', { reason: 'manual', site: 'Pairs' });
  assert(hasEvent('run_stop', (e) => e.p.reason === 'manual'), 'manual stop tracked');

  /* ------------------------------------------------------------------ */
  /* 9. Tokare and limits per service                                   */
  /* ------------------------------------------------------------------ */

  console.log('\n[9] per-service limits');
  await resetAll();
  await handle('auth/login', { nickName: '上限テスト' });

  await handle('dev/setCount', { count: 50 });
  eq((await bg.getState('Tokare')).atLimit, true, 'Tokare at 50');
  eq((await bg.getState('Tinder')).atLimit, true, 'Tinder at 50');
  eq((await bg.getState('With')).atLimit, true, 'With at 50');

  await handle('dev/presetSubs', { preset: 'active' });
  await handle('dev/setCount', { count: 5000 });
  let v = await bg.getState('Pairs');
  eq(v.atLimit, false, 'VIP not limited at 5000');
  eq(v.stopReached, true, 'VIP stop condition reached at 5000 (>3000)');

  console.log('\n----------------------------------------');
  console.log('PASS: ' + passed + '  FAIL: ' + failed);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
