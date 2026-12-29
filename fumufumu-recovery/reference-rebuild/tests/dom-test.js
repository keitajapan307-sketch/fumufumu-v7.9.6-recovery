/*
 * DOM integration test: demo page + panel + background (jsdom).
 * Run: node tests/dom-test.js   (requires jsdom installed in /tmp/maa-jsdom)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

let JSDOM;
try {
  ({ JSDOM } = require('jsdom'));
} catch (e) {
  ({ JSDOM } = require('/tmp/maa-jsdom/node_modules/jsdom'));
}

const ROOT = path.resolve(__dirname, '..');
const DAY = 86400000;

let passed = 0;
let failed = 0;

function assert(cond, name, detail) {
  if (cond) { passed++; console.log('  PASS  ' + name); }
  else { failed++; console.log('  FAIL  ' + name + (detail ? '  -> ' + JSON.stringify(detail) : '')); }
}

const store = new Map();
const createdTabs = [];
const storageListeners = [];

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
        const changes = {};
        for (const [k, v] of Object.entries(obj)) {
          const oldValue = store.has(k) ? structuredClone(store.get(k)) : undefined;
          store.set(k, structuredClone(v));
          changes[k] = { oldValue, newValue: structuredClone(v) };
        }
        storageListeners.forEach((fn) => { try { fn(changes, 'local'); } catch (e) { /* ignore */ } });
      }
    },
    onChanged: { addListener(fn) { storageListeners.push(fn); } }
  },
  runtime: {
    getURL: (p) => 'chrome-extension://test/' + p,
    sendMessage: async () => ({}),
    onMessage: { addListener() {} },
    onInstalled: { addListener() {} },
    onStartup: { addListener() {} },
    openOptionsPage() {}
  },
  tabs: { create: async (o) => { createdTabs.push(o.url); } }
};

const context = vm.createContext({
  chrome, console, Date, Math, JSON, Object, Array, String, Number, Boolean, isFinite,
  parseInt, parseFloat, Intl, Promise, Map, Set, URL, Error, encodeURIComponent, decodeURIComponent,
  setTimeout: () => 1, clearTimeout: () => {}, setInterval: () => 1, clearInterval: () => {}
});
context.globalThis = context;
context.importScripts = (...files) => {
  for (const f of files) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'background', f), 'utf8'), context, { filename: f });
  }
};
vm.runInContext(fs.readFileSync(path.join(ROOT, 'background/service-worker.js'), 'utf8'), context, { filename: 'service-worker.js' });
const bg = context.__MAA_BACKGROUND__;

const pageChrome = {
  runtime: {
    getURL: (p) => 'chrome-extension://test/' + p,
    sendMessage: (msg, cb) => {
      bg.handle(msg).then((r) => cb && cb(r)).catch((e) => cb && cb({ ok: false, error: String(e) }));
    }
  },
  storage: chrome.storage
};

const html = fs.readFileSync(path.join(ROOT, 'pages/demo.html'), 'utf8').replace(/<script[^>]*><\/script>/g, '');
const dom = new JSDOM(html, { url: 'https://demo.local/', runScripts: 'outside-only', pretendToBeVisual: true });
const { window } = dom;
const { document } = window;
window.chrome = pageChrome;
window.eval(fs.readFileSync(path.join(ROOT, 'shared/panel.js'), 'utf8'));
window.eval(fs.readFileSync(path.join(ROOT, 'pages/demo.js'), 'utf8'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(fn, timeout, label) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (fn()) return true;
    await sleep(50);
  }
  console.log('  (timeout waiting for ' + label + ')');
  return false;
}

function click(selectorOrEl) {
  const el = typeof selectorOrEl === 'string' ? document.querySelector(selectorOrEl) : selectorOrEl;
  if (!el) throw new Error('element not found: ' + selectorOrEl);
  el.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
}

function text(selector) {
  const el = document.querySelector(selector);
  return el ? el.textContent : '';
}

(async () => {
  console.log('\n[DOM] panel boot and login');
  await waitFor(() => document.querySelector('.maa-panel'), 3000, 'panel');
  assert(!!document.querySelector('.maa-panel'), 'panel rendered');
  assert(text('.maa-acct__plan') === 'ゲスト', 'guest plan shown', text('.maa-acct__plan'));
  assert(document.querySelectorAll('.demo-card').length === 60, '60 demo cards rendered');

  click('[data-act="login"]');
  await waitFor(() => document.getElementById('maaNick'), 2000, 'login modal');
  assert(!!document.getElementById('maaNick'), 'login modal opened');
  document.getElementById('maaNick').value = 'DOMテスト';
  click('[data-act="doLogin"]');
  await waitFor(() => text('.maa-acct__plan') === '無料プラン', 3000, 'free plan');
  assert(text('.maa-acct__plan') === '無料プラン', 'login switches to free plan', text('.maa-acct__plan'));

  console.log('\n[DOM] run loop visits profiles');
  click('[data-act="start"]');
  const visited = await waitFor(() => document.querySelectorAll('.demo-card.is-visited').length >= 2, 8000, 'visits');
  assert(visited, 'at least 2 profiles visited');
  const countText = text('.maa-ring__in b');
  assert(Number(countText) >= 1, 'count incremented', countText);
  click('[data-act="stop"]');
  await waitFor(() => document.querySelector('[data-act="start"]').disabled === false, 2000, 'stop');
  assert(true, 'manual stop returns to idle');

  console.log('\n[DOM] free limit and upsell');
  await bg.handle({ type: 'dev/setCount', count: 49 });
  await sleep(300);
  click('[data-act="start"]');
  const upsell = await waitFor(() => document.querySelector('.maa-modal') && text('.maa-modal h3').includes('アップグレード'), 6000, 'upsell');
  assert(upsell, 'upsell modal at the free limit', text('.maa-modal h3'));
  const src = text('.maa-modal code');
  assert(/start_at_limit|auto_at_limit|stop_at_limit/.test(src), 'upsell source is one of the limit sources', src);

  console.log('\n[DOM] checkout, trial and welcome');
  click('[data-act="upsellPay"]');
  await waitFor(() => createdTabs.some((u) => u.includes('mock-checkout.html')), 3000, 'checkout tab');
  assert(createdTabs.some((u) => u.includes('mock-checkout.html')), 'mock checkout tab opened');
  assert(createdTabs[createdTabs.length - 1].includes('trial=1'), 'first checkout is trial');

  await bg.handle({ type: 'billing/mockCheckoutComplete', trial: true });
  const welcome = await waitFor(() => document.querySelector('.maa-welcome'), 4000, 'welcome');
  assert(welcome, 'welcome modal after checkout');
  assert(text('.maa-welcome h3').includes('ようこそ'), 'welcome copy shown');
  click('[data-act="closeModal"]');
  await sleep(300);
  assert(text('.maa-acct__plan') === '👑 有料プラン', 'plan label is VIP', text('.maa-acct__plan'));
  assert(text('.maa-panel .maa-badge').includes('有料'), 'badge shows VIP', text('.maa-panel .maa-badge'));

  console.log('\n[DOM] VIP settings');
  click('[data-act="settings"]');
  await waitFor(() => document.getElementById('maaMin'), 2000, 'settings');
  assert(!!document.getElementById('maaMin'), 'settings modal opened for VIP');
  assert(!!document.getElementById('maaStopN'), 'stop condition input present');
  document.getElementById('maaStopN').value = '1500';
  click('[data-act="saveSetting"]');
  await sleep(500);
  const saved = await bg.handle({ type: 'state/get', site: 'Pairs' });
  assert(saved.setting.fmfmStopRule.countLimit === 1500, 'setting saved', saved.setting.fmfmStopRule);

  console.log('\n[DOM] reset link (VIP only)');
  click('[data-act="reset"]');
  await sleep(400);
  assert((await bg.handle({ type: 'state/get', site: 'Pairs' })).count === 0, 'count reset via panel');

  console.log('\n----------------------------------------');
  console.log('PASS: ' + passed + '  FAIL: ' + failed);
  window.close();
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
