/*
 * MatchAuto Assistant — per-service settings and validation.
 * Defaults mirror the reference extension v7.9.6 (free limit 50/day, Tokare fixed 50).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MAASettings = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DEFAULTS = {
    Pairs: {
      fmfmInterval: 0.8,
      limit: 50,
      fmfmRandom: false,
      goodPercentage: 100,
      autoReload: true,
      fmfmPopup: false,
      fmfmNoLimit: true,
      countLimit: 2000,
      saveMemory: false,
      fmfmStopRule: { stopWhenOverCount: true, countLimit: 3000 },
      fmfmSpeed: { min: 0.5, max: 1.5 },
      pairsFmfmRule: { reload: { enable: true, count: 400 } }
    },
    With: {
      fmfmInterval: 0.8,
      limit: 50,
      fmfmRandom: false,
      goodPercentage: 100,
      autoReload: true,
      fmfmPopup: false,
      fmfmNoLimit: true,
      countLimit: 2000,
      saveMemory: false,
      fmfmStopRule: { stopWhenOverCount: true, countLimit: 3000 },
      fmfmSpeed: { min: 0.5, max: 1 },
      withFmfmRule: { reload: { enable: false, count: 500 } }
    },
    Tinder: {
      fmfmInterval: 0.8,
      limit: 50,
      fmfmRandom: false,
      goodPercentage: 95,
      autoReload: true,
      fmfmPopup: false,
      fmfmNoLimit: false,
      countLimit: 3000,
      autoMessage: false,
      message: 'はじめまして！',
      fmfmStopRule: { stopWhenOverCount: true, countLimit: 3000 },
      fmfmSpeed: { min: 0.5, max: 1 },
      tinderSwipeRule: {
        distanceLimit: 60,
        nopeBot: false,
        nopeOverDistance: false,
        nopeRandom: false,
        nopeRandomPercentage: 5
      }
    },
    Tokare: {
      fmfmInterval: 0.8,
      limit: null, // reference: Infinity -> free limit is fixed at 50
      fmfmRandom: false,
      goodPercentage: 100,
      autoReload: true,
      fmfmPopup: false,
      fmfmNoLimit: true,
      countLimit: 2000,
      fmfmStopRule: { stopWhenOverCount: true, countLimit: 1000 },
      fmfmSpeed: { min: 1, max: 3 },
      tokareFmfmRule: { autoLike: false }
    }
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function defaults() { return clone(DEFAULTS); }

  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }

  function merge(base, patch) {
    Object.keys(patch || {}).forEach(function (k) {
      if (isObj(patch[k]) && isObj(base[k])) merge(base[k], patch[k]);
      else base[k] = patch[k];
    });
    return base;
  }

  /** Free daily limit: Tokare is fixed 50, the others use setting.limit (default 50). */
  function freeLimit(site, setting) {
    if (site === 'Tokare') return 50;
    var s = setting || {};
    return typeof s.limit === 'number' && isFinite(s.limit) ? s.limit : 50;
  }

  function validatePatch(site, patch, current) {
    if (!DEFAULTS[site]) return { ok: false, error: '不明なサイトです' };
    var out = merge(clone(DEFAULTS[site]), current || {});
    if (!patch || typeof patch !== 'object') return { ok: true, value: out };

    if (patch.fmfmSpeed) {
      var mn = Number(patch.fmfmSpeed.min);
      var mx = Number(patch.fmfmSpeed.max);
      if (!isFinite(mn) || !isFinite(mx)) return { ok: false, error: '速度には数値を指定してください' };
      if (mn < 0.1 || mx > 10) return { ok: false, error: '速度は0.1〜10秒の範囲で指定してください' };
      if (mn > mx) return { ok: false, error: '速度の最小値は最大値以下にしてください' };
      out.fmfmSpeed = { min: Math.round(mn * 10) / 10, max: Math.round(mx * 10) / 10 };
    }

    if (patch.fmfmStopRule) {
      var sw = !!patch.fmfmStopRule.stopWhenOverCount;
      var cl = Number(patch.fmfmStopRule.countLimit);
      if (!isFinite(cl)) return { ok: false, error: '停止人数には数値を指定してください' };
      if (cl < 100 || cl > 10000) return { ok: false, error: '停止人数は100〜10,000の範囲で指定してください' };
      cl = Math.round(cl / 100) * 100;
      out.fmfmStopRule = { stopWhenOverCount: sw, countLimit: cl };
    }

    var reloadKey = site === 'With' ? 'withFmfmRule' : 'pairsFmfmRule';
    if (patch[reloadKey] && patch[reloadKey].reload) {
      var re = !!patch[reloadKey].reload.enable;
      var rc = Number(patch[reloadKey].reload.count);
      if (!isFinite(rc)) return { ok: false, error: 'リロード人数には数値を指定してください' };
      rc = Math.round(rc / 100) * 100;
      if (rc < 100 || rc > 5000) return { ok: false, error: 'リロード人数は100〜5,000の範囲で指定してください' };
      out[reloadKey] = { reload: { enable: re, count: rc } };
    }

    if (site === 'Tinder') {
      if (typeof patch.autoMessage === 'boolean') out.autoMessage = patch.autoMessage;
      if (typeof patch.message === 'string') out.message = patch.message.slice(0, 200);
      if (patch.tinderSwipeRule) {
        var t = merge(clone(DEFAULTS.Tinder.tinderSwipeRule), out.tinderSwipeRule || {});
        if (typeof patch.tinderSwipeRule.nopeBot === 'boolean') t.nopeBot = patch.tinderSwipeRule.nopeBot;
        if (patch.tinderSwipeRule.nopeRandomPercentage != null) {
          var nr = Number(patch.tinderSwipeRule.nopeRandomPercentage);
          if (!isFinite(nr) || nr < 0 || nr > 100) return { ok: false, error: 'ランダムNope率は0〜100の範囲で指定してください' };
          t.nopeRandomPercentage = Math.round(nr);
        }
        out.tinderSwipeRule = t;
      }
    }

    if (site === 'Tokare' && patch.tokareFmfmRule && typeof patch.tokareFmfmRule.autoLike === 'boolean') {
      out.tokareFmfmRule = { autoLike: patch.tokareFmfmRule.autoLike };
    }

    return { ok: true, value: out };
  }

  return {
    DEFAULTS: DEFAULTS,
    defaults: defaults,
    freeLimit: freeLimit,
    validatePatch: validatePatch,
    sites: ['Pairs', 'With', 'Tinder', 'Tokare']
  };
});
