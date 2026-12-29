/*
 * MatchAuto Assistant — plan / subscription state machine.
 * Ports the behaviour of the reference extension v7.9.6 (subState / isVIP / planName).
 * Pure functions only: no chrome APIs, no network.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MAAPlan = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DAY = 86400000;

  /** Normalize a timestamp that may be a number, Date, Firestore Timestamp or ISO string. */
  function ms(v) {
    if (v == null) return null;
    if (typeof v === 'number') return isFinite(v) ? v : null;
    if (v instanceof Date) return v.getTime();
    if (typeof v.toDate === 'function') return v.toDate().getTime();
    if (typeof v.toMillis === 'function') return v.toMillis();
    if (typeof v.seconds === 'number') return v.seconds * 1000;
    var t = Date.parse(v);
    return isNaN(t) ? null : t;
  }

  /**
   * Reference behaviour (function iu):
   * - no subs            -> inactive
   * - any non-ending sub -> active, not canceling
   * - all ending         -> active until the latest cancel_at / current_period_end
   * - trial              -> any status === 'trialing'
   * - pastDue            -> some past_due and none active/trialing
   */
  function subState(subs) {
    if (!subs || !subs.length) return { active: false, cancelAtPeriodEnd: false, trial: false };

    var isEnding = function (s) {
      return !!s.cancel_at_period_end || ms(s.cancel_at) != null;
    };
    var trial = subs.some(function (s) { return s.status === 'trialing'; });
    var pastDue = subs.some(function (s) { return s.status === 'past_due'; }) &&
      !subs.some(function (s) { return s.status === 'active' || s.status === 'trialing'; })
      ? { pastDue: true } : {};

    if (subs.some(function (s) { return !isEnding(s); })) {
      return Object.assign({ active: true, cancelAtPeriodEnd: false, trial: trial }, pastDue);
    }

    var ends = subs.map(function (s) {
      var a = ms(s.cancel_at);
      return a != null ? a : ms(s.current_period_end);
    }).filter(function (v) { return v != null; });

    return Object.assign({
      active: true,
      cancelAtPeriodEnd: true,
      periodEnd: ends.length ? Math.max.apply(null, ends) : undefined,
      trial: trial
    }, pastDue);
  }

  /** Subscriptions the reference query keeps: trialing/active/past_due and not expired. */
  function activeSubs(subs, now) {
    return (subs || []).filter(function (s) {
      return (s.status === 'trialing' || s.status === 'active' || s.status === 'past_due') &&
        ms(s.current_period_end) > now;
    });
  }

  function isVIP(subs, isGod, now) {
    return subState(activeSubs(subs, now)).active || isGod === true;
  }

  /** guest / free / trial / canceled / vip (guest is decided by the caller: no user). */
  function planName(subs, isGod, now) {
    var st = subState(activeSubs(subs, now));
    var vip = st.active || isGod === true;
    if (!vip) return 'free';
    if (st.cancelAtPeriodEnd) return 'canceled';
    if (st.trial) return 'trial';
    return 'vip';
  }

  function dayKey(t) {
    var d = new Date(t);
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  /** Analytics day: JST calendar date (YYYY-MM-DD). */
  function jstDay(t) {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit'
      }).format(new Date(t));
    } catch (e) {
      return dayKey(t);
    }
  }

  function startOfDay(t) {
    var d = new Date(t);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  }

  function timeOfDay(t) {
    return t - startOfDay(t);
  }

  function remainToMidnight(t) {
    var d = new Date(t);
    var next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
    return Math.max(0, next - t);
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function hhmmss(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor((s % 3600) / 60)) + ':' + pad(s % 60);
  }

  function daysLeft(t, now) {
    if (t == null) return 0;
    return Math.max(0, Math.ceil((t - now) / DAY));
  }

  function dateLabel(t) {
    var d = new Date(t);
    return d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate();
  }

  return {
    DAY: DAY,
    ms: ms,
    subState: subState,
    activeSubs: activeSubs,
    isVIP: isVIP,
    planName: planName,
    dayKey: dayKey,
    jstDay: jstDay,
    startOfDay: startOfDay,
    timeOfDay: timeOfDay,
    remainToMidnight: remainToMidnight,
    hhmmss: hhmmss,
    daysLeft: daysLeft,
    dateLabel: dateLabel
  };
});
