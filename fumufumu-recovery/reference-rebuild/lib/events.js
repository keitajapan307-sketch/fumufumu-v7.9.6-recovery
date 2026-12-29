/*
 * MatchAuto Assistant — analytics event whitelist and payload shaping.
 * The 32 names and the shaping rules (12 keys, 80 chars, 2 decimals) follow the reference.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MAAEvents = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var NAMES = [
    'install', 'update', 'popup_open', 'popup_click', 'guide_view', 'coach_step',
    'tour_complete', 'panel_view', 'tokare_help_view', 'login_click', 'login_success',
    'login_fail', 'logout', 'run_start', 'run_stop', 'setting_open', 'setting_save',
    'warning', 'free_limit_reached', 'upsell_view', 'checkout_click', 'checkout_open',
    'checkout_error', 'portal_open', 'purchase_welcome_view', 'bonus_box_open',
    'bonus_note_click', 'plan_change', 'account_menu_open'
  ];

  var MAX_KEYS = 12;
  var MAX_STRING = 80;

  function round2(n) { return Math.round(n * 100) / 100; }

  /** Keep at most 12 keys; strings cut to 80 chars; numbers rounded to 2 decimals. */
  function shape(p) {
    if (!p || typeof p !== 'object') return undefined;
    var out = {};
    Object.keys(p).slice(0, MAX_KEYS).forEach(function (k) {
      var v = p[k];
      if (typeof v === 'string') v = v.slice(0, MAX_STRING);
      else if (typeof v === 'number') v = round2(v);
      else if (v == null || typeof v === 'boolean') { /* keep as is */ }
      else v = String(v).slice(0, MAX_STRING);
      out[k] = v;
    });
    return out;
  }

  return { NAMES: NAMES, MAX_KEYS: MAX_KEYS, MAX_STRING: MAX_STRING, shape: shape };
});
