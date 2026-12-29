(function() {
    function e(e) {
        return e
    }

    function t(e) {
        let t = Object.create(null);
        for (let n of e.split(`,`)) t[n] = 1;
        return e => e in t
    }
    var n = {},
        r = [],
        i = () => {},
        a = () => !1,
        o = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
        s = e => e.startsWith(`onUpdate:`),
        c = Object.assign,
        l = (e, t) => {
            let n = e.indexOf(t);
            n > -1 && e.splice(n, 1)
        },
        u = Object.prototype.hasOwnProperty,
        d = (e, t) => u.call(e, t),
        f = Array.isArray,
        p = e => S(e) === `[object Map]`,
        m = e => S(e) === `[object Set]`,
        h = e => S(e) === `[object Date]`,
        g = e => typeof e == `function`,
        _ = e => typeof e == `string`,
        v = e => typeof e == `symbol`,
        y = e => typeof e == `object` && !!e,
        b = e => (y(e) || g(e)) && g(e.then) && g(e.catch),
        x = Object.prototype.toString,
        S = e => x.call(e),
        C = e => S(e).slice(8, -1),
        w = e => S(e) === `[object Object]`,
        T = e => _(e) && e !== `NaN` && e[0] !== `-` && `` + parseInt(e, 10) === e,
        E = t(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),
        D = 1e4,
        O = e => {
            let t = Object.create(null),
                n = 0;
            return (r => {
                let i = t[r];
                return i === void 0 ? (++n > D && (t = Object.create(null), n = 1), t[r] = e(r)) : i
            })
        },
        k = /-\w/g,
        A = O(e => e.replace(k, e => e.slice(1).toUpperCase())),
        ee = /\B([A-Z])/g,
        j = O(e => e.replace(ee, `-$1`).toLowerCase()),
        M = O(e => e.charAt(0).toUpperCase() + e.slice(1)),
        te = O(e => e ? `on${M(e)}` : ``),
        N = (e, t) => !Object.is(e, t),
        ne = (e, ...t) => {
            for (let n = 0; n < e.length; n++) e[n](...t)
        },
        re = (e, t, n, r = !1) => {
            Object.defineProperty(e, t, {
                configurable: !0,
                enumerable: !1,
                writable: r,
                value: n
            })
        },
        ie = e => {
            let t = parseFloat(e);
            return isNaN(t) ? e : t
        },
        ae, oe = () => ae ||= typeof globalThis < `u` ? globalThis : typeof self < `u` ? self : typeof window < `u` ? window : typeof global < `u` ? global : {};

    function se(e) {
        if (f(e)) {
            let t = {};
            for (let n = 0; n < e.length; n++) {
                let r = e[n],
                    i = _(r) ? de(r) : se(r);
                if (i)
                    for (let e in i) t[e] = i[e]
            }
            return t
        }
        if (_(e) || y(e)) return e
    }
    var ce = /;(?![^(]*\))/g,
        le = /:([^]+)/,
        ue = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;

    function de(e) {
        let t = {};
        return e.replace(ue, e => e.startsWith(`/*`) ? `` : e).split(ce).forEach(e => {
            if (e) {
                let n = e.split(le);
                n.length > 1 && (t[n[0].trim()] = n[1].trim())
            }
        }), t
    }

    function P(e) {
        let t = ``;
        if (_(e)) t = e;
        else if (f(e))
            for (let n = 0; n < e.length; n++) {
                let r = P(e[n]);
                r && (t += r + ` `)
            } else if (y(e))
                for (let n in e) e[n] && (t += n + ` `);
        return t.trim()
    }
    var fe = t(`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`);

    function pe(e) {
        return !!e || e === ``
    }

    function me(e, t, n) {
        if (e.length !== t.length) return !1;
        let r = !0;
        for (let i = 0; r && i < e.length; i++) r = ve(e[i], t[i], n);
        return r
    }

    function he(e, t, n) {
        if (e.size !== t.size) return !1;
        let r = Array.from(t),
            i = new Uint8Array(r.length);
        for (let t of e) {
            let e = -1;
            for (let a = 0; a < r.length; a++)
                if (!i[a] && ve(t, r[a], n)) {
                    e = a;
                    break
                } if (e < 0) return !1;
            i[e] = 1
        }
        return !0
    }

    function ge(e, t, n) {
        let r = p(e),
            i = p(t);
        if (r || i || (r = m(e), i = m(t), r || i)) return r && i ? he(e, t, n) : !1;
        if (Object.keys(e).length !== Object.keys(t).length) return !1;
        for (let r in e) {
            let i = d(e, r),
                a = d(t, r);
            if (i && !a || !i && a || !ve(e[r], t[r], n)) return !1
        }
        return be(e) === be(t)
    }

    function _e(e, t, n, r) {
        n ||= [new Map, new Map];
        let [i, a] = n;
        if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
        i.set(e, t), a.set(t, e);
        let o = r(e, t, n);
        return i.delete(e), a.delete(t), o
    }

    function ve(e, t, n) {
        if (e === t) return !0;
        let r = h(e),
            i = h(t);
        return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = v(e), i = v(t), r || i ? e === t : (r = f(e), i = f(t), r || i ? r && i ? _e(e, t, n, me) : !1 : (r = y(e), i = y(t), r || i ? !r || !i ? !1 : _e(e, t, n, ge) : String(e) === String(t))))
    }

    function ye(e, t) {
        return e.findIndex(e => ve(e, t))
    }

    function be(e) {
        return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != `function` && typeof e.valueOf != `function` ? S(e) : String(e)
    }
    var xe = e => !!(e && e.__v_isRef === !0),
        F = e => _(e) ? e : e == null ? `` : f(e) || y(e) && (e.toString === x || !g(e.toString)) ? xe(e) ? F(e.value) : JSON.stringify(e, Se, 2) : String(e),
        Se = (e, t) => xe(t) ? Se(e, t.value) : p(t) ? {
            [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ce(t, r) + ` =>`] = n, e), {})
        } : m(t) ? {
            [`Set(${t.size})`]: [...t.values()].map(e => Ce(e))
        } : v(t) ? Ce(t) : y(t) && !f(t) && !w(t) ? String(t) : t,
        Ce = (e, t = ``) => v(e) ? `Symbol(${e.description??t})` : e,
        we, Te = class {
            constructor(e = !1) {
                this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && we && (we.active ? (this.parent = we, this.index = (we.scopes || (we.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1))
            }
            get active() {
                return this._active
            }
            pause() {
                if (this._active) {
                    this._isPaused = !0;
                    let e, t;
                    if (this.scopes) {
                        let n = this.scopes.slice();
                        for (e = 0, t = n.length; e < t; e++) n[e].pause()
                    }
                    for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause()
                }
            }
            resume() {
                if (this._active && this._isPaused) {
                    this._isPaused = !1;
                    let e, t;
                    if (this.scopes) {
                        let n = this.scopes.slice();
                        for (e = 0, t = n.length; e < t; e++) n[e].resume()
                    }
                    let n = this.effects.slice();
                    for (e = 0, t = n.length; e < t; e++) n[e].resume()
                }
            }
            run(e) {
                if (this._active) {
                    let t = we;
                    try {
                        return we = this, e()
                    } finally {
                        we = t
                    }
                }
            }
            on() {
                ++this._on === 1 && (this.prevScope = we, we = this)
            }
            off() {
                if (this._on > 0 && --this._on === 0) {
                    if (we === this) we = this.prevScope;
                    else {
                        let e = we;
                        for (; e;) {
                            if (e.prevScope === this) {
                                e.prevScope = this.prevScope;
                                break
                            }
                            e = e.prevScope
                        }
                    }
                    this.prevScope = void 0
                }
            }
            stop(e) {
                if (this._active) {
                    this._active = !1;
                    let t, n;
                    for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
                    for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
                    if (this.cleanups.length = 0, this.scopes) {
                        let e = this.scopes.slice();
                        for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
                        this.scopes.length = 0
                    }
                    if (!this.detached && this.parent && !e) {
                        let e = this.parent.scopes.pop();
                        e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index)
                    }
                    this.parent = void 0
                }
            }
        };

    function Ee(e) {
        return new Te(e)
    }

    function De() {
        return we
    }

    function Oe(e, t = !1) {
        we && (we.active ? we.cleanups.push(e) : e())
    }
    var ke, Ae = new WeakSet,
        je = class {
            constructor(e) {
                this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, we && (we.active ? we.effects.push(this) : this.flags &= -2)
            }
            pause() {
                this.flags |= 64
            }
            resume() {
                this.flags & 64 && (this.flags &= -65, Ae.has(this) && (Ae.delete(this), this.trigger()))
            }
            notify() {
                this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Fe(this)
            }
            run() {
                if (!(this.flags & 1)) return this.fn();
                this.flags |= 2, Je(this), Re(this);
                let e = ke,
                    t = We;
                ke = this, We = !0;
                try {
                    return this.fn()
                } finally {
                    ze(this), ke = e, We = t, this.flags &= -3
                }
            }
            stop() {
                if (this.flags & 1) {
                    for (let e = this.deps; e; e = e.nextDep) He(e);
                    this.deps = this.depsTail = void 0, Je(this), this.onStop && this.onStop(), this.flags &= -2
                }
            }
            trigger() {
                this.flags & 64 ? Ae.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty()
            }
            runIfDirty() {
                Be(this) && this.run()
            }
            get dirty() {
                return Be(this)
            }
        },
        Me = 0,
        Ne, Pe;

    function Fe(e, t = !1) {
        e.flags |= 8, t ? (e.next = Pe, Pe = e) : (e.next = Ne, Ne = e)
    }

    function Ie() {
        Me++
    }

    function Le() {
        if (--Me > 0) return;
        if (Pe) {
            let e = Pe;
            for (Pe = void 0; e;) {
                let t = e.next;
                e.next = void 0, e.flags &= -9, e = t
            }
        }
        let e;
        for (; Ne;) {
            let t = Ne;
            for (Ne = void 0; t;) {
                let n = t.next;
                if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
                    t.trigger()
                } catch (t) {
                    e ||= t
                }
                t = n
            }
        }
        if (e) throw e
    }

    function Re(e) {
        for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t
    }

    function ze(e) {
        let t, n = e.depsTail,
            r = n;
        for (; r;) {
            let e = r.prevDep;
            r.version === -1 ? (r === n && (n = e), He(r), Ue(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e
        }
        e.deps = t, e.depsTail = n
    }

    function Be(e) {
        for (let t = e.deps; t; t = t.nextDep)
            if (t.dep.version !== t.version || t.dep.computed && (Ve(t.dep.computed) || t.dep.version !== t.version)) return !0;
        return !!e._dirty
    }

    function Ve(e) {
        if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ye) || (e.globalVersion = Ye, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Be(e)))) return;
        e.flags |= 2;
        let t = e.dep,
            n = ke,
            r = We;
        ke = e, We = !0;
        try {
            Re(e);
            let n = e.fn(e._value);
            (t.version === 0 || N(n, e._value)) && (e.flags |= 128, e._value = n, t.version++)
        } catch (e) {
            throw t.version++, e
        } finally {
            ke = n, We = r, ze(e), e.flags &= -3
        }
    }

    function He(e, t = !1) {
        let {
            dep: n,
            prevSub: r,
            nextSub: i
        } = e;
        if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
            n.computed.flags &= -5;
            for (let e = n.computed.deps; e; e = e.nextDep) He(e, !0)
        }!t && !--n.sc && n.map && n.map.delete(n.key)
    }

    function Ue(e) {
        let {
            prevDep: t,
            nextDep: n
        } = e;
        t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0)
    }
    var We = !0,
        Ge = [];

    function Ke() {
        Ge.push(We), We = !1
    }

    function qe() {
        let e = Ge.pop();
        We = e === void 0 || e
    }

    function Je(e) {
        let {
            cleanup: t
        } = e;
        if (e.cleanup = void 0, t) {
            let e = ke;
            ke = void 0;
            try {
                t()
            } finally {
                ke = e
            }
        }
    }
    var Ye = 0,
        Xe = class {
            constructor(e, t) {
                this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0
            }
        },
        Ze = class {
            constructor(e) {
                this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0
            }
            track(e) {
                if (!ke || !We || ke === this.computed) return;
                let t = this.activeLink;
                if (t === void 0 || t.sub !== ke) t = this.activeLink = new Xe(ke, this), ke.deps ? (t.prevDep = ke.depsTail, ke.depsTail.nextDep = t, ke.depsTail = t) : ke.deps = ke.depsTail = t, Qe(t);
                else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
                    let e = t.nextDep;
                    e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = ke.depsTail, t.nextDep = void 0, ke.depsTail.nextDep = t, ke.depsTail = t, ke.deps === t && (ke.deps = e)
                }
                return t
            }
            trigger(e) {
                this.version++, Ye++, this.notify(e)
            }
            notify(e) {
                Ie();
                try {
                    for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify()
                } finally {
                    Le()
                }
            }
        };

    function Qe(e) {
        if (e.dep.sc++, e.sub.flags & 4) {
            let t = e.dep.computed;
            if (t && !e.dep.subs) {
                t.flags |= 20;
                for (let e = t.deps; e; e = e.nextDep) Qe(e)
            }
            let n = e.dep.subs;
            n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e
        }
    }
    var $e = new WeakMap,
        et = Symbol(``),
        tt = Symbol(``),
        nt = Symbol(``);

    function rt(e, t, n) {
        if (We && ke) {
            let t = $e.get(e);
            t || $e.set(e, t = new Map);
            let r = t.get(n);
            r || (t.set(n, r = new Ze), r.map = t, r.key = n), r.track()
        }
    }

    function it(e, t, n, r, i, a) {
        let o = $e.get(e);
        if (!o) {
            Ye++;
            return
        }
        let s = e => {
            e && e.trigger()
        };
        if (Ie(), t === `clear`) o.forEach(s);
        else {
            let i = f(e),
                a = i && T(n);
            if (i && n === `length`) {
                let e = Number(r);
                o.forEach((t, n) => {
                    (n === `length` || n === nt || !v(n) && n >= e) && s(t)
                })
            } else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(nt)), t) {
                case `add`:
                    i ? a && s(o.get(`length`)) : (s(o.get(et)), p(e) && s(o.get(tt)));
                    break;
                case `delete`:
                    i || (s(o.get(et)), p(e) && s(o.get(tt)));
                    break;
                case `set`:
                    p(e) && s(o.get(et))
            }
        }
        Le()
    }

    function at(e, t) {
        let n = $e.get(e);
        return n && n.get(t)
    }

    function ot(e) {
        let t = I(e);
        return t === e || (rt(t, `iterate`, nt), Kt(e)) ? t : Gt(e) ? Wt(e) ? t.map(e => Xt(Yt(e))) : t.map(Xt) : t.map(Yt)
    }

    function st(e) {
        return rt(e = I(e), `iterate`, nt), e
    }

    function ct(e, t) {
        return Gt(e) ? Xt(Wt(e) ? Yt(t) : t) : Yt(t)
    }
    var lt = {
        __proto__: null,
        [Symbol.iterator]() {
            return ut(this, Symbol.iterator, e => ct(this, e))
        },
        concat(...e) {
            return ot(this).concat(...e.map(e => f(e) ? ot(e) : e))
        },
        entries() {
            return ut(this, `entries`, e => (e[1] = ct(this, e[1]), e))
        },
        every(e, t) {
            return pt(this, `every`, e, t, void 0, arguments)
        },
        filter(e, t) {
            return pt(this, `filter`, e, t, e => e.map(e => ct(this, e)), arguments)
        },
        find(e, t) {
            return pt(this, `find`, e, t, e => ct(this, e), arguments)
        },
        findIndex(e, t) {
            return pt(this, `findIndex`, e, t, void 0, arguments)
        },
        findLast(e, t) {
            return pt(this, `findLast`, e, t, e => ct(this, e), arguments)
        },
        findLastIndex(e, t) {
            return pt(this, `findLastIndex`, e, t, void 0, arguments)
        },
        forEach(e, t) {
            return pt(this, `forEach`, e, t, void 0, arguments)
        },
        includes(...e) {
            return ht(this, `includes`, e)
        },
        indexOf(...e) {
            return ht(this, `indexOf`, e)
        },
        join(e) {
            return ot(this).join(e)
        },
        lastIndexOf(...e) {
            return ht(this, `lastIndexOf`, e)
        },
        map(e, t) {
            return pt(this, `map`, e, t, void 0, arguments)
        },
        pop() {
            return gt(this, `pop`)
        },
        push(...e) {
            return gt(this, `push`, e)
        },
        reduce(e, ...t) {
            return mt(this, `reduce`, e, t)
        },
        reduceRight(e, ...t) {
            return mt(this, `reduceRight`, e, t)
        },
        shift() {
            return gt(this, `shift`)
        },
        some(e, t) {
            return pt(this, `some`, e, t, void 0, arguments)
        },
        splice(...e) {
            return gt(this, `splice`, e)
        },
        toReversed() {
            return ot(this).toReversed()
        },
        toSorted(e) {
            return ot(this).toSorted(e)
        },
        toSpliced(...e) {
            return ot(this).toSpliced(...e)
        },
        unshift(...e) {
            return gt(this, `unshift`, e)
        },
        values() {
            return ut(this, `values`, e => ct(this, e))
        }
    };

    function ut(e, t, n) {
        let r = st(e),
            i = r[t],
            a = i.call(r);
        if (r !== e && !Kt(e)) {
            if (a[Symbol.toStringTag] === `Array Iterator`) {
                let e = Object.create(Object.getPrototypeOf(a));
                return e.next = () => dt(a.next(), n), i !== ft[t] && Object.defineProperties(e, {
                    return: {
                        get() {
                            let e = a.return;
                            return typeof e == `function` ? e.bind(a) : e
                        }
                    },
                    throw: {
                        get() {
                            let e = a.throw;
                            return typeof e == `function` ? e.bind(a) : e
                        }
                    }
                }), e
            }
            a._next = a.next, a.next = () => dt(a._next(), n)
        }
        return a
    }

    function dt(e, t) {
        return e.done || (e.value = t(e.value)), e
    }
    var ft = Array.prototype;

    function pt(e, t, n, r, i, a) {
        let o = st(e),
            s = o !== e && !Kt(e),
            c = o[t];
        if (c !== ft[t]) {
            let t = c.apply(e, a);
            return s ? Yt(t) : t
        }
        let l = n;
        o !== e && (s ? l = function(t, r) {
            return n.call(this, ct(e, t), r, e)
        } : n.length > 2 && (l = function(t, r) {
            return n.call(this, t, r, e)
        }));
        let u = c.call(o, l, r);
        return s && i ? i(u) : u
    }

    function mt(e, t, n, r) {
        let i = st(e),
            a = i !== e && !Kt(e),
            o = n,
            s = !1;
        i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
            return s && (s = !1, t = ct(e, t)), n.call(this, t, ct(e, r), i, e)
        }) : n.length > 3 && (o = function(t, r, i) {
            return n.call(this, t, r, i, e)
        }));
        let c = i[t](o, ...r);
        return s ? ct(e, c) : c
    }

    function ht(e, t, n) {
        let r = I(e);
        rt(r, `iterate`, nt);
        let i = r[t](...n);
        return (i === -1 || i === !1) && qt(n[0]) ? (n[0] = I(n[0]), r[t](...n)) : i
    }

    function gt(e, t, n = []) {
        Ke(), Ie();
        let r = I(e)[t].apply(e, n);
        return Le(), qe(), r
    }
    var _t = t(`__proto__,__v_isRef,__isVue`),
        vt = new Set(Object.getOwnPropertyNames(Symbol).filter(e => e !== `arguments` && e !== `caller`).map(e => Symbol[e]).filter(v));

    function yt(e) {
        v(e) || (e = String(e));
        let t = I(this);
        return rt(t, `has`, e), t.hasOwnProperty(e)
    }
    var bt = class {
            constructor(e = !1, t = !1) {
                this._isReadonly = e, this._isShallow = t
            }
            get(e, t, n) {
                if (t === `__v_skip`) return e.__v_skip;
                let r = this._isReadonly,
                    i = this._isShallow;
                if (t === `__v_isReactive`) return !r;
                if (t === `__v_isReadonly`) return r;
                if (t === `__v_isShallow`) return i;
                if (t === `__v_raw`) return n === (r ? i ? Rt : Lt : i ? It : Ft).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
                let a = f(e);
                if (!r) {
                    let e;
                    if (a && (e = lt[t])) return e;
                    if (t === `hasOwnProperty`) return yt
                }
                let o = Reflect.get(e, t, Zt(e) ? e : n);
                if ((v(t) ? vt.has(t) : _t(t)) || (r || rt(e, `get`, t), i)) return o;
                if (Zt(o)) {
                    let e = a && T(t) ? o : o.value;
                    return r && y(e) ? Ht(e) : e
                }
                return y(o) ? r ? Ht(o) : Bt(o) : o
            }
        },
        xt = class extends bt {
            constructor(e = !1) {
                super(!1, e)
            }
            set(e, t, n, r) {
                let i = e[t],
                    a = f(e) && T(t);
                if (!this._isShallow) {
                    let e = Gt(i);
                    if (!Kt(n) && !Gt(n) && (i = I(i), n = I(n)), !a && Zt(i) && !Zt(n)) return e || (i.value = n), !0
                }
                let o = a ? Number(t) < e.length : d(e, t),
                    s = Reflect.set(e, t, n, Zt(e) ? e : r);
                return e === I(r) && s && (o ? N(n, i) && it(e, `set`, t, n, i) : it(e, `add`, t, n)), s
            }
            deleteProperty(e, t) {
                let n = d(e, t),
                    r = e[t],
                    i = Reflect.deleteProperty(e, t);
                return i && n && it(e, `delete`, t, void 0, r), i
            }
            has(e, t) {
                let n = Reflect.has(e, t);
                return v(t) && vt.has(t) || rt(e, `has`, t), n
            }
            ownKeys(e) {
                return rt(e, `iterate`, f(e) ? `length` : et), Reflect.ownKeys(e)
            }
        },
        St = class extends bt {
            constructor(e = !1) {
                super(!0, e)
            }
            set(e, t) {
                return !0
            }
            deleteProperty(e, t) {
                return !0
            }
        },
        Ct = new xt,
        wt = new St,
        Tt = new xt(!0),
        Et = e => e,
        Dt = e => Reflect.getPrototypeOf(e);

    function Ot(e, t, n) {
        return function(...r) {
            let i = this.__v_raw,
                a = I(i),
                o = p(a),
                s = e === `entries` || e === Symbol.iterator && o,
                l = e === `keys` && o,
                u = i[e](...r),
                d = n ? Et : t ? Xt : Yt;
            return !t && rt(a, `iterate`, l ? tt : et), c(Object.create(u), {
                next() {
                    let {
                        value: e,
                        done: t
                    } = u.next();
                    return t ? {
                        value: e,
                        done: t
                    } : {
                        value: s ? [d(e[0]), d(e[1])] : d(e),
                        done: t
                    }
                }
            })
        }
    }

    function kt(e) {
        return function(...t) {
            return e === `delete` ? !1 : e === `clear` ? void 0 : this
        }
    }

    function At(e, t) {
        let n = {
            get(n) {
                let r = this.__v_raw,
                    i = I(r),
                    a = I(n);
                e || (N(n, a) && rt(i, `get`, n), rt(i, `get`, a));
                let {
                    has: o
                } = Dt(i), s = t ? Et : e ? Xt : Yt;
                if (o.call(i, n)) return s(r.get(n));
                if (o.call(i, a)) return s(r.get(a));
                r !== i && r.get(n)
            },
            get size() {
                let t = this.__v_raw;
                return !e && rt(I(t), `iterate`, et), t.size
            },
            has(t) {
                let n = this.__v_raw,
                    r = I(n),
                    i = I(t);
                return e || (N(t, i) && rt(r, `has`, t), rt(r, `has`, i)), t === i ? n.has(t) : n.has(t) || n.has(i)
            },
            forEach(n, r) {
                let i = this,
                    a = i.__v_raw,
                    o = I(a),
                    s = t ? Et : e ? Xt : Yt;
                return !e && rt(o, `iterate`, et), a.forEach((e, t) => n.call(r, s(e), s(t), i))
            }
        };
        return c(n, e ? {
            add: kt(`add`),
            set: kt(`set`),
            delete: kt(`delete`),
            clear: kt(`clear`)
        } : {
            add(e) {
                let n = I(this),
                    r = Dt(n),
                    i = I(e),
                    a = !t && !Kt(e) && !Gt(e) ? i : e;
                return r.has.call(n, a) || N(e, a) && r.has.call(n, e) || N(i, a) && r.has.call(n, i) || (n.add(a), it(n, `add`, a, a)), this
            },
            set(e, n) {
                t || Kt(n) || Gt(n) || (n = I(n));
                let r = I(this),
                    {
                        has: i,
                        get: a
                    } = Dt(r),
                    o = i.call(r, e);
                o ||= (e = I(e), i.call(r, e));
                let s = a.call(r, e);
                return r.set(e, n), o ? N(n, s) && it(r, `set`, e, n, s) : it(r, `add`, e, n), this
            },
            delete(e) {
                let t = I(this),
                    {
                        has: n,
                        get: r
                    } = Dt(t),
                    i = n.call(t, e);
                i ||= (e = I(e), n.call(t, e));
                let a = r ? r.call(t, e) : void 0,
                    o = t.delete(e);
                return i && it(t, `delete`, e, void 0, a), o
            },
            clear() {
                let e = I(this),
                    t = e.size !== 0,
                    n = e.clear();
                return t && it(e, `clear`, void 0, void 0, void 0), n
            }
        }), [`keys`, `values`, `entries`, Symbol.iterator].forEach(r => {
            n[r] = Ot(r, e, t)
        }), n
    }

    function jt(e, t) {
        let n = At(e, t);
        return (r, i, a) => i === `__v_isReactive` ? !e : i === `__v_isReadonly` ? e : i === `__v_isShallow` ? t : i === `__v_raw` ? r : Reflect.get(d(n, i) && i in r ? n : r, i, a)
    }
    var Mt = {
            get: jt(!1, !1)
        },
        Nt = {
            get: jt(!1, !0)
        },
        Pt = {
            get: jt(!0, !1)
        },
        Ft = new WeakMap,
        It = new WeakMap,
        Lt = new WeakMap,
        Rt = new WeakMap;

    function zt(e) {
        switch (e) {
            case `Object`:
            case `Array`:
                return 1;
            case `Map`:
            case `Set`:
            case `WeakMap`:
            case `WeakSet`:
                return 2;
            default:
                return 0
        }
    }

    function Bt(e) {
        return Gt(e) ? e : Ut(e, !1, Ct, Mt, Ft)
    }

    function Vt(e) {
        return Ut(e, !1, Tt, Nt, It)
    }

    function Ht(e) {
        return Ut(e, !0, wt, Pt, Lt)
    }

    function Ut(e, t, n, r, i) {
        if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
        let a = i.get(e);
        if (a) return a;
        let o = zt(C(e));
        if (o === 0) return e;
        let s = new Proxy(e, o === 2 ? r : n);
        return i.set(e, s), s
    }

    function Wt(e) {
        return Gt(e) ? Wt(e.__v_raw) : !!(e && e.__v_isReactive)
    }

    function Gt(e) {
        return !!(e && e.__v_isReadonly)
    }

    function Kt(e) {
        return !!(e && e.__v_isShallow)
    }

    function qt(e) {
        return e ? !!e.__v_raw : !1
    }

    function I(e) {
        let t = e && e.__v_raw;
        return t ? I(t) : e
    }

    function Jt(e) {
        return !d(e, `__v_skip`) && Object.isExtensible(e) && re(e, `__v_skip`, !0), e
    }
    var Yt = e => y(e) ? Bt(e) : e,
        Xt = e => y(e) ? Ht(e) : e;

    function Zt(e) {
        return e ? e.__v_isRef === !0 : !1
    }

    function L(e) {
        return $t(e, !1)
    }

    function Qt(e) {
        return $t(e, !0)
    }

    function $t(e, t) {
        return Zt(e) ? e : new en(e, t)
    }
    var en = class {
        constructor(e, t) {
            this.dep = new Ze, this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : I(e), this._value = t ? e : Yt(e), this.__v_isShallow = t
        }
        get value() {
            return this.dep.track(), this._value
        }
        set value(e) {
            let t = this._rawValue,
                n = this.__v_isShallow || Kt(e) || Gt(e);
            e = n ? e : I(e), N(e, t) && (this._rawValue = e, this._value = n ? e : Yt(e), this.dep.trigger())
        }
    };

    function tn(e) {
        e.dep && e.dep.trigger()
    }

    function R(e) {
        return Zt(e) ? e.value : e
    }

    function nn(e) {
        return g(e) ? e() : R(e)
    }
    var rn = {
        get: (e, t, n) => t === `__v_raw` ? e : R(Reflect.get(e, t, n)),
        set: (e, t, n, r) => {
            let i = e[t];
            return Zt(i) && !Zt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r)
        }
    };

    function an(e) {
        return Wt(e) ? e : new Proxy(e, rn)
    }

    function on(e) {
        let t = f(e) ? Array(e.length) : {};
        for (let n in e) t[n] = un(e, n);
        return t
    }
    var sn = class {
            constructor(e, t, n) {
                this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = v(t) ? t : String(t), this._raw = I(e);
                let r = !0,
                    i = e;
                if (!f(e) || v(this._key) || !T(this._key))
                    do r = !qt(i) || Kt(i); while (r && (i = i.__v_raw));
                this._shallow = r
            }
            get value() {
                let e = this._object[this._key];
                return this._shallow && (e = R(e)), this._value = e === void 0 ? this._defaultValue : e
            }
            set value(e) {
                if (this._shallow && Zt(this._raw[this._key])) {
                    let t = this._object[this._key];
                    if (Zt(t)) {
                        t.value = e;
                        return
                    }
                }
                this._object[this._key] = e
            }
            get dep() {
                return at(this._raw, this._key)
            }
        },
        cn = class {
            constructor(e) {
                this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0
            }
            get value() {
                return this._value = this._getter()
            }
        };

    function ln(e, t, n) {
        return Zt(e) ? e : g(e) ? new cn(e) : y(e) && arguments.length > 1 ? un(e, t, n) : L(e)
    }

    function un(e, t, n) {
        return new sn(e, t, n)
    }
    var dn = class {
        constructor(e, t, n) {
            this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ze(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ye - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n
        }
        notify() {
            if (this.flags |= 16, !(this.flags & 8) && ke !== this) return Fe(this, !0), !0
        }
        get value() {
            let e = this.dep.track();
            return Ve(this), e && (e.version = this.dep.version), this._value
        }
        set value(e) {
            this.setter && this.setter(e)
        }
    };

    function fn(e, t, n = !1) {
        let r, i;
        return g(e) ? r = e : (r = e.get, i = e.set), new dn(r, i, n)
    }
    var pn = {},
        mn = new WeakMap,
        hn = void 0;

    function gn(e, t = !1, n = hn) {
        if (n) {
            let t = mn.get(n);
            t || mn.set(n, t = []), t.push(e)
        }
    }

    function _n(e, t, r = n) {
        let {
            immediate: a,
            deep: o,
            once: s,
            scheduler: c,
            augmentJob: u,
            call: d
        } = r, p = e => o ? e : Kt(e) || o === !1 || o === 0 ? vn(e, 1) : vn(e), m, h, _, v, y = !1, b = !1;
        if (Zt(e) ? (h = () => e.value, y = Kt(e)) : Wt(e) ? (h = () => p(e), y = !0) : f(e) ? (b = !0, y = e.some(e => Wt(e) || Kt(e)), h = () => e.map(e => {
                if (Zt(e)) return e.value;
                if (Wt(e)) return p(e);
                if (g(e)) return d ? d(e, 2) : e()
            })) : h = g(e) ? t ? d ? () => d(e, 2) : e : () => {
                if (_) {
                    Ke();
                    try {
                        _()
                    } finally {
                        qe()
                    }
                }
                let t = hn;
                hn = m;
                try {
                    return d ? d(e, 3, [v]) : e(v)
                } finally {
                    hn = t
                }
            } : i, t && o) {
            let e = h,
                t = o === !0 ? 1 / 0 : o;
            h = () => vn(e(), t)
        }
        let x = De(),
            S = () => {
                m.stop(), x && x.active && l(x.effects, m)
            };
        if (s && t) {
            let e = t;
            t = (...t) => {
                try {
                    return e(...t)
                } finally {
                    S()
                }
            }
        }
        let C = b ? Array(e.length).fill(pn) : pn,
            w = e => {
                if (m.flags & 1 && (m.dirty || e)) {
                    if (t) {
                        let n = m.run();
                        if (e || o || y || (b ? n.some((e, t) => N(e, C[t])) : N(n, C))) {
                            let e = hn;
                            Ke();
                            try {
                                _ && _(), hn = m;
                                let e = [n, C === pn ? void 0 : b && C[0] === pn ? [] : C, v];
                                C = n, d ? d(t, 3, e) : t(...e)
                            } finally {
                                hn = e, qe()
                            }
                        }
                    } else m.run()
                }
            };
        return u && u(w), m = new je(h), m.scheduler = c ? () => c(w, !1) : w, v = e => gn(e, !1, m), _ = m.onStop = () => {
            let e = mn.get(m);
            if (e) {
                if (d) d(e, 4);
                else
                    for (let t of e) t();
                mn.delete(m)
            }
        }, t ? a ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S
    }

    function vn(e, t = 1 / 0, n) {
        if (t <= 0 || !y(e) || e.__v_skip || (n ||= new Map, (n.get(e) || 0) >= t)) return e;
        if (n.set(e, t), t--, Zt(e)) vn(e.value, t, n);
        else if (f(e))
            for (let r = 0; r < e.length; r++) vn(e[r], t, n);
        else if (m(e) || p(e)) e.forEach(e => {
            vn(e, t, n)
        });
        else if (w(e)) {
            for (let r in e) vn(e[r], t, n);
            for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && vn(e[r], t, n)
        }
        return e
    }

    function yn(e, t, n, r) {
        try {
            return r ? e(...r) : e()
        } catch (e) {
            xn(e, t, n)
        }
    }

    function bn(e, t, n, r) {
        if (g(e)) {
            let i = yn(e, t, n, r);
            return i && b(i) && i.catch(e => {
                xn(e, t, n, void 0, !0)
            }), i
        }
        if (f(e)) {
            let i = [];
            for (let a = 0; a < e.length; a++) i.push(bn(e[a], t, n, r));
            return i
        }
    }

    function xn(e, t, r, i = !0, a = !1) {
        let o = t ? t.vnode : null,
            {
                errorHandler: s,
                throwUnhandledErrorInProduction: c
            } = t && t.appContext.config || n;
        if (t) {
            let n = t.parent,
                i = t.proxy,
                o = `https://vuejs.org/error-reference/#runtime-${r}`;
            for (; n;) {
                let t = n.ec;
                if (t && !n.isUnmounted && (!a || n.scope.active)) {
                    for (let n = 0; n < t.length; n++)
                        if (t[n](e, i, o) === !1) return
                }
                n = n.parent
            }
            if (s) {
                Ke(), yn(s, null, 10, [e, i, o]), qe();
                return
            }
        }
        Sn(e, r, o, i, c)
    }

    function Sn(e, t, n, r = !0, i = !1) {
        if (i) throw e;
        console.error(e)
    }
    var Cn = [],
        wn = -1,
        Tn = [],
        En = null,
        Dn = 0,
        On = Promise.resolve(),
        kn = null;

    function An(e) {
        let t = kn || On;
        return e ? t.then(this ? e.bind(this) : e) : t
    }

    function jn(e) {
        let t = wn + 1,
            n = Cn.length;
        for (; t < n;) {
            let r = t + n >>> 1,
                i = Cn[r],
                a = zn(i);
            a < e || a === e && i.flags & 2 ? t = r + 1 : n = r
        }
        return t
    }

    function Mn(e) {
        if (!(e.flags & 1)) {
            let t = zn(e),
                n = Cn[Cn.length - 1];
            !n || !(e.flags & 2) && t >= zn(n) ? Cn.push(e) : Cn.splice(jn(t), 0, e), e.flags |= 1, Nn()
        }
    }

    function Nn() {
        kn ||= On.then(Bn)
    }

    function Pn(e) {
        if (!f(e)) En && e.id === -1 ? En.splice(Dn + 1, 0, e) : e.flags & 1 || (Tn.push(e), e.flags |= 1);
        else
            for (let t = 0; t < e.length; t++) Tn.push(e[t]);
        Nn()
    }

    function Fn(e, t, n, r = wn + 1) {
        for (; r < Cn.length; r++) {
            let n = Cn[r];
            if (n && n.flags & 2) {
                if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
                Cn.splice(r, 1), r = e ? r - 1 : wn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2)
            }
        }
    }

    function In(e, t, n = 0) {
        if (Tn.length) {
            let e = Tn,
                r = 0;
            if (t) {
                e = [];
                for (let i = 0; i < Tn.length; i++) {
                    let a = Tn[i];
                    (a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Tn[r++] = a: e.push(a)
                }
            }
            let i = [...new Set(e)].sort((e, t) => zn(e) - zn(t));
            if (Tn.length = r, En) {
                for (let e = 0; e < i.length; e++) En.push(i[e]);
                return
            }
            for (En = i, Dn = 0; Dn < En.length; Dn++) {
                let e = En[Dn];
                e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2
            }
            En = null, Dn = 0
        }
    }
    var Ln = !1;

    function Rn(e, t) {
        if (Ln) {
            e();
            return
        }
        let n = t === void 0 ? void 0 : new Set(Tn);
        e(), Ln = !0;
        try {
            Fn(void 0, t), In(void 0, n, t)
        } finally {
            Ln = !1
        }
    }
    var zn = e => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;

    function Bn(e) {
        try {
            for (wn = 0; wn < Cn.length; wn++) {
                let e = Cn[wn];
                e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), yn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2))
            }
        } finally {
            for (; wn < Cn.length; wn++) {
                let e = Cn[wn];
                e && (e.flags &= -2)
            }
            wn = -1, Cn.length = 0, In(e), kn = null, (Cn.length || Tn.length) && Bn(e)
        }
    }
    var Vn = null,
        Hn = null;

    function Un(e) {
        let t = Vn;
        return Vn = e, Hn = e && e.type.__scopeId || null, t
    }

    function Wn(e, t = Vn, n) {
        if (!t || e._n) return e;
        let r = (...n) => {
            r._d && ya(-1);
            let i = Un(t),
                a = ha.length,
                o;
            try {
                o = e(...n)
            } finally {
                for (let e = ha.length; e > a; e--) _a();
                Un(i), r._d && ya(1)
            }
            return o
        };
        return r._n = !0, r._c = !0, r._d = !0, r
    }

    function Gn(e, t) {
        if (Vn === null) return e;
        let r = no(Vn),
            i = e.dirs ||= [];
        for (let e = 0; e < t.length; e++) {
            let [a, o, s, c = n] = t[e];
            a && (g(a) && (a = {
                mounted: a,
                updated: a
            }), a.deep && vn(o), i.push({
                dir: a,
                instance: r,
                value: o,
                oldValue: void 0,
                arg: s,
                modifiers: c
            }))
        }
        return e
    }

    function Kn(e, t, n, r) {
        let i = e;
        if (r === `beforeMount`) e._mount = e;
        else if (r === `beforeUpdate`) {
            let n = t && t._mount;
            n && (n._latest = e, e._mount = n)
        } else if (r === `mounted`) {
            let t = e._latest;
            e._mount = e._latest = void 0, t && (i = t, t._mount = void 0)
        }
        let a = i.dirs,
            o = t && t.dirs;
        for (let s = 0; s < a.length; s++) {
            let l = a[s];
            o ? l.oldValue = o[s].value : r === `mounted` && l.oldValue !== void 0 && (l = c({}, l, {
                oldValue: void 0
            }));
            let u = l.dir[r];
            u && (Ke(), bn(u, n, 8, [e.el, l, i, t]), qe())
        }
    }

    function qn(e, t) {
        if (za) {
            let n = za.provides,
                r = za.parent && za.parent.provides;
            r === n && (n = za.provides = Object.create(r)), n[e] = t
        }
    }

    function Jn(e, t, n = !1) {
        let r = Ba();
        if (r || bi) {
            let i = bi ? bi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
            if (i && e in i) return i[e];
            if (arguments.length > 1) return n && g(t) ? t.call(r && r.proxy) : t
        }
    }

    function Yn() {
        return !!(Ba() || bi)
    }
    var Xn = Symbol.for(`v-scx`),
        Zn = () => Jn(Xn);

    function Qn(e, t) {
        return $n(e, null, t)
    }

    function z(e, t, n) {
        return $n(e, t, n)
    }

    function $n(e, t, r = n) {
        let {
            immediate: a,
            deep: o,
            flush: s,
            once: l
        } = r, u = c({}, r), d = t && a || !t && s !== `post`, f;
        if (Ka) {
            if (s === `sync`) {
                let e = Zn();
                f = e.__watcherHandles ||= []
            } else if (!d) {
                let e = () => {};
                return e.stop = i, e.resume = i, e.pause = i, e
            }
        }
        let p = za;
        u.call = (e, t, n) => bn(e, p, t, n);
        let m = !1;
        s === `post` ? u.scheduler = e => {
            e.i = p, Qi(e, p && p.suspense)
        } : s !== `sync` && (m = !0, u.scheduler = (e, t) => {
            t ? e() : Mn(e)
        }), u.augmentJob = e => {
            t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p))
        };
        let h = _n(e, t, u);
        return Ka && (f ? f.push(h) : d && h()), h
    }

    function er(e, t, n) {
        let r = this.proxy,
            i = _(e) ? e.includes(`.`) ? tr(r, e) : () => r[e] : e.bind(r, r),
            a;
        g(t) ? a = t : (a = t.handler, n = t);
        let o = Ua(this),
            s = $n(i, a.bind(r), n);
        return o(), s
    }

    function tr(e, t) {
        let n = t.split(`.`);
        return () => {
            let t = e;
            for (let e = 0; e < n.length && t; e++) t = t[n[e]];
            return t
        }
    }
    var nr = new WeakMap,
        rr = Symbol(`_vte`),
        ir = e => e.__isTeleport,
        ar = e => e && (e.disabled || e.disabled === ``),
        or = e => e && (e.defer || e.defer === ``),
        sr = e => typeof SVGElement < `u` && e instanceof SVGElement,
        cr = e => typeof MathMLElement == `function` && e instanceof MathMLElement,
        lr = (e, t) => {
            let n = e && e.to;
            return _(n) ? t ? t(n) : null : n
        },
        ur = {
            name: `Teleport`,
            __isTeleport: !0,
            process(e, t, n, r, i, a, o, s, c, l) {
                let {
                    mc: u,
                    pc: d,
                    pbc: f,
                    o: {
                        insert: p,
                        querySelector: m,
                        createText: h,
                        createComment: g,
                        parentNode: _
                    }
                } = l, v = ar(t.props), {
                    dynamicChildren: y
                } = t, b = (e, t, n) => {
                    e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c)
                }, x = (e = t) => {
                    let n = ar(e.props),
                        r = e.target = lr(e.props, m),
                        a = hr(r, e, h, p);
                    r && (o !== `svg` && sr(r) ? o = `svg` : o !== `mathml` && cr(r) && (o = `mathml`), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = new Set)).add(r), n || (b(e, r, a), mr(e, !1)))
                }, S = e => {
                    let t = () => {
                        if (nr.get(e) === t) {
                            if (nr.delete(e), ar(e.props)) {
                                let t = _(e.el) || n;
                                b(e, t, e.anchor), mr(e, !0)
                            }
                            x(e)
                        }
                    };
                    nr.set(e, t), Qi(t, a)
                };
                if (e == null) {
                    let e = t.el = h(``),
                        i = t.anchor = h(``);
                    if (p(e, n, r), p(i, n, r), or(t.props) || a && a.pendingBranch) {
                        S(t);
                        return
                    }
                    v && (b(t, n, i), mr(t, !0)), x()
                } else {
                    t.el = e.el;
                    let r = t.anchor = e.anchor,
                        u = nr.get(e);
                    if (u) {
                        u.flags |= 8, nr.delete(e), S(t);
                        return
                    }
                    t.targetStart = e.targetStart;
                    let p = t.target = e.target,
                        h = t.targetAnchor = e.targetAnchor,
                        g = ar(e.props),
                        _ = g ? n : p,
                        b = g ? r : h;
                    if (o === `svg` || sr(p) ? o = `svg` : (o === `mathml` || cr(p)) && (o = `mathml`), y ? (f(e.dynamicChildren, y, _, i, a, o, s), ia(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : dr(t, n, r, l, 1);
                    else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
                        let e = lr(t.props, m);
                        e && (t.target = e, dr(t, e, null, l, 0))
                    } else g && dr(t, p, h, l, 1);
                    mr(t, v)
                }
            },
            remove(e, t, n, {
                um: r,
                o: {
                    remove: i
                }
            }, a) {
                let {
                    shapeFlag: o,
                    children: s,
                    anchor: c,
                    targetStart: l,
                    targetAnchor: u,
                    target: d,
                    props: f
                } = e, p = ar(f), m = a || !p, h = nr.get(e);
                if (h && (h.flags |= 8, nr.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16)
                    for (let e = 0; e < s.length; e++) {
                        let i = s[e];
                        r(i, t, n, m, !!i.dynamicChildren)
                    }
            },
            move: dr,
            hydrate: fr
        };

    function dr(e, t, n, {
        o: {
            insert: r
        },
        m: i
    }, a = 2) {
        a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
        let {
            el: o,
            anchor: s,
            shapeFlag: c,
            children: l,
            props: u
        } = e, d = a === 2;
        if (d && r(o, t, n), !nr.has(e) && (!d || ar(u)) && c & 16)
            for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
        d && r(s, t, n)
    }

    function fr(e, t, n, r, i, a, {
        o: {
            nextSibling: o,
            parentNode: s,
            querySelector: c,
            insert: l,
            createText: u
        }
    }, d) {
        function f(e, n) {
            let r = n;
            for (; r;) {
                if (r && r.nodeType === 8) {
                    if (r.data === `teleport start anchor`) t.targetStart = r;
                    else if (r.data === `teleport anchor`) {
                        t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
                        break
                    }
                }
                r = o(r)
            }
        }

        function p(e, t) {
            t.anchor = d(o(e), t, s(e), n, r, i, a)
        }
        let m = t.target = lr(t.props, c),
            h = ar(t.props);
        if (m) {
            let c = m._lpa || m.firstChild;
            t.shapeFlag & 16 && (h ? (f(m, c), p(e, t), t.targetAnchor || hr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || hr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), mr(t, h)
        } else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
        return t.anchor && o(t.anchor)
    }
    var pr = ur;

    function mr(e, t) {
        let n = e.ctx;
        n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor))
    }

    function hr(e, t, n, r, i = null) {
        let a = t.targetStart = n(``),
            o = t.targetAnchor = n(``);
        return a[rr] = o, e && (r(a, e, i), r(o, e, i)), o
    }
    var gr = Symbol(`_leaveCb`);

    function _r(e) {
        let t = e[0];
        if (e.length > 1) {
            for (let n of e)
                if (n.type !== pa) {
                    t = n;
                    break
                }
        }
        return t
    }

    function vr(e) {
        if (!Or(e)) return ir(e.type) && e.children ? _r(e.children) : e;
        if (e.component) return e.component.subTree;
        let {
            shapeFlag: t,
            children: n
        } = e;
        if (n) {
            if (t & 16) return n[0];
            if (t & 32 && g(n.default)) return n.default()
        }
    }

    function yr(e, t) {
        if (e.shapeFlag & 6 && e.component) {
            e.transition = t;
            let n = e.component.subTree;
            yr(ir(n.type) && vr(n) || n, t)
        } else if (e.shapeFlag & 128) {
            let n = e.suspense;
            if (n) {
                let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
                e && yr(e, t.clone(e))
            } else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)
        } else if (e.transition = t, e.type === B && f(e.children)) {
            let n = Di(e.children, !1);
            n && yr(n, t)
        }
    }

    function br(e) {
        if (e.component) return br(e.component.subTree);
        if (e.type === B) {
            let t = f(e.children) && Di(e.children, !1);
            return t ? br(t) : void 0
        }
        if (e.type !== pa) return e
    }

    function xr(e, t) {
        return g(e) ? c({
            name: e.name
        }, t, {
            setup: e
        }) : e
    }

    function Sr(e) {
        e.ids = [e.ids[0] + e.ids[2]++ + `-`, 0, 0]
    }

    function Cr(e, t) {
        let n;
        return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable)
    }
    var wr = new WeakMap;

    function Tr(e, t, r, i, o = !1) {
        if (f(e)) {
            e.forEach((e, n) => Tr(e, t && (f(t) ? t[n] : t), r, i, o));
            return
        }
        if (Dr(i) && !o) {
            i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && Tr(e, t, r, i.component.subTree);
            return
        }
        let s = i.shapeFlag & 4 ? no(i.component) : i.el,
            c = o ? null : s,
            {
                i: u,
                r: p
            } = e,
            m = t && t.r,
            h = u.refs === n ? u.refs = {} : u.refs,
            v = u.setupState,
            y = I(v),
            b = v === n ? a : e => !Cr(h, e) && d(y, e),
            x = (e, t) => !(t && Cr(h, t));
        if (m != null && m !== p) {
            if (Er(t), _(m)) h[m] = null, b(m) && (v[m] = null);
            else if (Zt(m)) {
                let e = t;
                x(m, e.k) && (m.value = null), e.k && (h[e.k] = null)
            }
        }
        if (g(p)) yn(p, u, 12, [c, h]);
        else {
            let t = _(p),
                n = Zt(p);
            if (t || n) {
                let i = () => {
                    if (e.f) {
                        let n = t ? b(p) ? v[p] : h[p] : x(p) || !e.k ? p.value : h[e.k];
                        if (o) f(n) && l(n, s);
                        else if (f(n)) n.includes(s) || n.push(s);
                        else if (t) h[p] = [s], b(p) && (v[p] = h[p]);
                        else {
                            let t = [s];
                            x(p, e.k) && (p.value = t), e.k && (h[e.k] = t)
                        }
                    } else t ? (h[p] = c, b(p) && (v[p] = c)) : n && (x(p, e.k) && (p.value = c), e.k && (h[e.k] = c))
                };
                if (c) {
                    let t = () => {
                        i(), wr.delete(e)
                    };
                    t.id = -1, wr.set(e, t), Qi(t, r)
                } else Er(e), i()
            }
        }
    }

    function Er(e) {
        let t = wr.get(e);
        t && (t.flags |= 8, wr.delete(e))
    }
    oe().requestIdleCallback, oe().cancelIdleCallback;
    var Dr = e => !!e.type.__asyncLoader,
        Or = e => e.type.__isKeepAlive;

    function kr(e, t) {
        jr(e, `a`, t)
    }

    function Ar(e, t) {
        jr(e, `da`, t)
    }

    function jr(e, t, n = za) {
        let r = e.__wdc ||= () => {
            let t = n;
            for (; t;) {
                if (t.isDeactivated) return;
                t = t.parent
            }
            return e()
        };
        if (Nr(t, r, n), n) {
            let e = n.parent;
            for (; e && e.parent;) Or(e.parent.vnode) && Mr(r, t, n, e), e = e.parent
        }
    }

    function Mr(e, t, n, r) {
        let i = Nr(t, e, r, !0),
            a = Nr(`um`, () => l(r[t], i), n);
        a.flags = 16
    }

    function Nr(e, t, n = za, r = !1) {
        if (n) {
            let i = n[e] || (n[e] = []),
                a = t.__weh ||= (...r) => {
                    Ke();
                    let i = Ua(n),
                        a = bn(t, n, e, r);
                    return i(), qe(), a
                };
            return r ? i.unshift(a) : i.push(a), a
        }
    }
    var Pr = e => (t, n = za) => {
            Ka && e !== `sp` || Nr(e, (...e) => t(...e), n)
        },
        Fr = Pr(`bm`),
        Ir = Pr(`m`),
        Lr = Pr(`bu`),
        Rr = Pr(`u`),
        zr = Pr(`bum`),
        Br = Pr(`um`),
        Vr = Pr(`sp`),
        Hr = Pr(`rtg`),
        Ur = Pr(`rtc`);

    function Wr(e, t = za) {
        Nr(`ec`, e, t)
    }
    var Gr = `components`;

    function Kr(e, t) {
        return Jr(Gr, e, !0, t) || e
    }
    var qr = Symbol.for(`v-ndc`);

    function Jr(e, t, n = !0, r = !1) {
        let i = Vn || za;
        if (i) {
            let n = i.type;
            if (e === Gr) {
                let e = ro(n, !1);
                if (e && (e === t || e === A(t) || e === M(A(t)))) return n
            }
            let a = Yr(i[e] || n[e], t) || Yr(i.appContext[e], t);
            return !a && r ? n : a
        }
    }

    function Yr(e, t) {
        return e && (e[t] || e[A(t)] || e[M(A(t))])
    }

    function Xr(e, t, n, r) {
        let i, a = n && n[r],
            o = f(e);
        if (o || _(e)) {
            let n = o && Wt(e),
                r = !1,
                s = !1;
            n && (r = !Kt(e), s = Gt(e), e = st(e)), i = Array(e.length);
            for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Xt(Yt(e[n])) : Yt(e[n]) : e[n], n, void 0, a && a[n])
        } else if (typeof e == `number`) {
            if (!Number.isInteger(e) || e < 0) i = [];
            else {
                i = Array(e);
                for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n])
            }
        } else if (y(e)) {
            if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
            else {
                let n = Object.keys(e);
                i = Array(n.length);
                for (let r = 0, o = n.length; r < o; r++) {
                    let o = n[r];
                    i[r] = t(e[o], o, r, a && a[r])
                }
            }
        } else i = [];
        return n && (n[r] = i), i
    }
    var Zr = e => e ? Ga(e) ? no(e) : Zr(e.parent) : null,
        Qr = c(Object.create(null), {
            $: e => e,
            $el: e => e.vnode.el,
            $data: e => e.data,
            $props: e => e.props,
            $attrs: e => e.attrs,
            $slots: e => e.slots,
            $refs: e => e.refs,
            $parent: e => Zr(e.parent),
            $root: e => Zr(e.root),
            $host: e => e.ce,
            $emit: e => e.emit,
            $options: e => si(e),
            $forceUpdate: e => e.f ||= () => {
                Mn(e.update)
            },
            $nextTick: e => e.n ||= An.bind(e.proxy),
            $watch: e => er.bind(e)
        }),
        $r = (e, t) => e !== n && !e.__isScriptSetup && d(e, t),
        ei = {
            get({
                _: e
            }, t) {
                if (t === `__v_skip`) return !0;
                let {
                    ctx: r,
                    setupState: i,
                    data: a,
                    props: o,
                    accessCache: s,
                    type: c,
                    appContext: l
                } = e;
                if (t[0] !== `$`) {
                    let e = s[t];
                    if (e !== void 0) switch (e) {
                            case 1:
                                return i[t];
                            case 2:
                                return a[t];
                            case 4:
                                return r[t];
                            case 3:
                                return o[t]
                        } else if ($r(i, t)) return s[t] = 1, i[t];
                        else if (a !== n && d(a, t)) return s[t] = 2, a[t];
                    else if (d(o, t)) return s[t] = 3, o[t];
                    else if (r !== n && d(r, t)) return s[t] = 4, r[t];
                    else ni && (s[t] = 0)
                }
                let u = Qr[t],
                    f, p;
                if (u) return t === `$attrs` && rt(e.attrs, `get`, ``), u(e);
                if ((f = c.__cssModules) && (f = f[t])) return f;
                if (r !== n && d(r, t)) return s[t] = 4, r[t];
                if (p = l.config.globalProperties, d(p, t)) return p[t]
            },
            set({
                _: e
            }, t, r) {
                let {
                    data: i,
                    setupState: a,
                    ctx: o
                } = e;
                return $r(a, t) ? (a[t] = r, !0) : i !== n && d(i, t) ? (i[t] = r, !0) : d(e.props, t) || t[0] === `$` && t.slice(1) in e ? !1 : (o[t] = r, !0)
            },
            has({
                _: {
                    data: e,
                    setupState: t,
                    accessCache: r,
                    ctx: i,
                    appContext: a,
                    props: o,
                    type: s
                }
            }, c) {
                let l;
                return !!(r[c] || e !== n && c[0] !== `$` && d(e, c) || $r(t, c) || d(o, c) || d(i, c) || d(Qr, c) || d(a.config.globalProperties, c) || (l = s.__cssModules) && l[c])
            },
            defineProperty(e, t, n) {
                return n.get == null ? d(n, `value`) && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n)
            }
        };

    function ti(e) {
        return f(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e
    }
    var ni = !0;

    function ri(e) {
        let t = si(e),
            n = e.proxy,
            r = e.ctx;
        ni = !1, t.beforeCreate && ai(t.beforeCreate, e, `bc`);
        let {
            data: a,
            computed: o,
            methods: s,
            watch: c,
            provide: l,
            inject: u,
            created: d,
            beforeMount: p,
            mounted: m,
            beforeUpdate: h,
            updated: _,
            activated: v,
            deactivated: b,
            beforeDestroy: x,
            beforeUnmount: S,
            destroyed: C,
            unmounted: w,
            render: T,
            renderTracked: E,
            renderTriggered: D,
            errorCaptured: O,
            serverPrefetch: k,
            expose: A,
            inheritAttrs: ee,
            components: j,
            directives: M,
            filters: te
        } = t;
        if (u && ii(u, r, null), s)
            for (let e in s) {
                let t = s[e];
                g(t) && (r[e] = t.bind(n))
            }
        if (a) {
            let t = a.call(n, n);
            y(t) && (e.data = Bt(t))
        }
        if (ni = !0, o)
            for (let e in o) {
                let t = o[e],
                    a = q({
                        get: g(t) ? t.bind(n, n) : g(t.get) ? t.get.bind(n, n) : i,
                        set: !g(t) && g(t.set) ? t.set.bind(n) : i
                    });
                Object.defineProperty(r, e, {
                    enumerable: !0,
                    configurable: !0,
                    get: () => a.value,
                    set: e => a.value = e
                })
            }
        if (c)
            for (let e in c) oi(c[e], r, n, e);
        if (l) {
            let e = g(l) ? l.call(n) : l;
            Reflect.ownKeys(e).forEach(t => {
                qn(t, e[t])
            })
        }
        d && ai(d, e, `c`);

        function N(e, t) {
            f(t) ? t.forEach(t => e(t.bind(n))) : t && e(t.bind(n))
        }
        if (N(Fr, p), N(Ir, m), N(Lr, h), N(Rr, _), N(kr, v), N(Ar, b), N(Wr, O), N(Ur, E), N(Hr, D), N(zr, S), N(Br, w), N(Vr, k), f(A)) {
            if (A.length) {
                let t = e.exposed ||= {};
                A.forEach(e => {
                    Object.defineProperty(t, e, {
                        get: () => n[e],
                        set: t => n[e] = t,
                        enumerable: !0
                    })
                })
            } else e.exposed ||= {}
        }
        T && e.render === i && (e.render = T), ee != null && (e.inheritAttrs = ee), j && (e.components = j), M && (e.directives = M), k && Sr(e)
    }

    function ii(e, t, n = i) {
        f(e) && (e = fi(e));
        for (let n in e) {
            let r = e[n],
                i;
            i = y(r) ? `default` in r ? Jn(r.from || n, r.default, !0) : Jn(r.from || n) : Jn(r), Zt(i) ? Object.defineProperty(t, n, {
                enumerable: !0,
                configurable: !0,
                get: () => i.value,
                set: e => i.value = e
            }) : t[n] = i
        }
    }

    function ai(e, t, n) {
        bn(f(e) ? e.map(e => e.bind(t.proxy)) : e.bind(t.proxy), t, n)
    }

    function oi(e, t, n, r) {
        let i = r.includes(`.`) ? tr(n, r) : () => n[r];
        if (_(e)) {
            let n = t[e];
            g(n) && z(i, n)
        } else if (g(e)) z(i, e.bind(n));
        else if (y(e)) {
            if (f(e)) e.forEach(e => oi(e, t, n, r));
            else {
                let r = g(e.handler) ? e.handler.bind(n) : t[e.handler];
                g(r) && z(i, r, e)
            }
        }
    }

    function si(e) {
        let t = e.type,
            {
                mixins: n,
                extends: r
            } = t,
            {
                mixins: i,
                optionsCache: a,
                config: {
                    optionMergeStrategies: o
                }
            } = e.appContext,
            s = a.get(t),
            c;
        return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach(e => ci(c, e, o, !0)), ci(c, t, o)), y(t) && a.set(t, c), c
    }

    function ci(e, t, n, r = !1) {
        let {
            mixins: i,
            extends: a
        } = t;
        a && ci(e, a, n, !0), i && i.forEach(t => ci(e, t, n, !0));
        for (let i in t)
            if (!(r && i === `expose`)) {
                let r = li[i] || n && n[i];
                e[i] = r ? r(e[i], t[i]) : t[i]
            } return e
    }
    var li = {
        data: ui,
        props: hi,
        emits: hi,
        methods: mi,
        computed: mi,
        beforeCreate: pi,
        created: pi,
        beforeMount: pi,
        mounted: pi,
        beforeUpdate: pi,
        updated: pi,
        beforeDestroy: pi,
        beforeUnmount: pi,
        destroyed: pi,
        unmounted: pi,
        activated: pi,
        deactivated: pi,
        errorCaptured: pi,
        serverPrefetch: pi,
        components: mi,
        directives: mi,
        watch: gi,
        provide: ui,
        inject: di
    };

    function ui(e, t) {
        return t ? e ? function() {
            return c(g(e) ? e.call(this, this) : e, g(t) ? t.call(this, this) : t)
        } : t : e
    }

    function di(e, t) {
        return mi(fi(e), fi(t))
    }

    function fi(e) {
        if (f(e)) {
            let t = {};
            for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
            return t
        }
        return e
    }

    function pi(e, t) {
        return e ? [...new Set([].concat(e, t))] : t
    }

    function mi(e, t) {
        return e ? c(Object.create(null), e, t) : t
    }

    function hi(e, t) {
        return e ? f(e) && f(t) ? [...new Set([...e, ...t])] : c(Object.create(null), ti(e), ti(t ?? {})) : t
    }

    function gi(e, t) {
        if (!e) return t;
        if (!t) return e;
        let n = c(Object.create(null), e);
        for (let r in t) n[r] = pi(e[r], t[r]);
        return n
    }

    function _i() {
        return {
            app: null,
            config: {
                isNativeTag: a,
                performance: !1,
                globalProperties: {},
                optionMergeStrategies: {},
                errorHandler: void 0,
                warnHandler: void 0,
                compilerOptions: {}
            },
            mixins: [],
            components: {},
            directives: {},
            provides: Object.create(null),
            optionsCache: new WeakMap,
            propsCache: new WeakMap,
            emitsCache: new WeakMap
        }
    }
    var vi = 0;

    function yi(e, t) {
        return function(n, r = null) {
            g(n) || (n = c({}, n)), r != null && !y(r) && (r = null);
            let i = _i(),
                a = new WeakSet,
                o = [],
                s = !1,
                l = i.app = {
                    _uid: vi++,
                    _component: n,
                    _props: r,
                    _container: null,
                    _context: i,
                    _instance: null,
                    version: ao,
                    get config() {
                        return i.config
                    },
                    set config(e) {},
                    use(e, ...t) {
                        return a.has(e) || (e && g(e.install) ? (a.add(e), e.install(l, ...t)) : g(e) && (a.add(e), e(l, ...t))), l
                    },
                    mixin(e) {
                        return i.mixins.includes(e) || i.mixins.push(e), l
                    },
                    component(e, t) {
                        return t ? (i.components[e] = t, l) : i.components[e]
                    },
                    directive(e, t) {
                        return t ? (i.directives[e] = t, l) : i.directives[e]
                    },
                    mount(a, o, c) {
                        if (!s) {
                            let u = l._ceVNode || W(n, r);
                            return u.appContext = i, c === !0 ? c = `svg` : c === !1 && (c = void 0), o && t ? t(u, a) : e(u, a, c), s = !0, l._container = a, a.__vue_app__ = l, no(u.component)
                        }
                    },
                    onUnmount(e) {
                        o.push(e)
                    },
                    unmount() {
                        s && (bn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__)
                    },
                    provide(e, t) {
                        return i.provides[e] = t, l
                    },
                    runWithContext(e) {
                        let t = bi;
                        bi = l;
                        try {
                            return e()
                        } finally {
                            bi = t
                        }
                    }
                };
            return l
        }
    }
    var bi = null,
        xi = (e, t) => t === `modelValue` || t === `model-value` ? e.modelModifiers : e[`${t}Modifiers`] || e[`${A(t)}Modifiers`] || e[`${j(t)}Modifiers`];

    function Si(e, t, ...r) {
        if (e.isUnmounted) return;
        let i = e.vnode.props || n,
            a = r,
            o = t.startsWith(`update:`),
            s = o && xi(i, t.slice(7));
        s && (s.trim && (a = r.map(e => _(e) ? e.trim() : e)), s.number && (a = a.map(ie)));
        let c, l = i[c = te(t)] || i[c = te(A(t))];
        !l && o && (l = i[c = te(j(t))]), l && bn(l, e, 6, a);
        let u = i[c + `Once`];
        if (u) {
            if (!e.emitted) e.emitted = {};
            else if (e.emitted[c]) return;
            e.emitted[c] = !0, bn(u, e, 6, a)
        }
    }
    var Ci = new WeakMap;

    function wi(e, t, n = !1) {
        let r = n ? Ci : t.emitsCache,
            i = r.get(e);
        if (i !== void 0) return i;
        let a = e.emits,
            o = {},
            s = !1;
        if (!g(e)) {
            let r = e => {
                let n = wi(e, t, !0);
                n && (s = !0, c(o, n))
            };
            !n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r)
        }
        return !a && !s ? (y(e) && r.set(e, null), null) : (f(a) ? a.forEach(e => o[e] = null) : c(o, a), y(e) && r.set(e, o), o)
    }

    function Ti(e, t) {
        return !e || !o(t) ? !1 : (t = t.slice(2), t = t === `Once` ? t : t.replace(/Once$/, ``), d(e, t[0].toLowerCase() + t.slice(1)) || d(e, j(t)) || d(e, t))
    }

    function Ei(e) {
        let {
            type: t,
            vnode: n,
            proxy: r,
            withProxy: i,
            propsOptions: [a],
            slots: o,
            attrs: c,
            emit: l,
            render: u,
            renderCache: d,
            props: f,
            data: p,
            setupState: m,
            ctx: h,
            inheritAttrs: g
        } = e, _ = Un(e), v, y;
        try {
            if (n.shapeFlag & 4) {
                let e = i || r,
                    t = e;
                v = Aa(u.call(t, e, d, f, m, p, h)), y = c
            } else {
                let e = t;
                v = Aa(e.length > 1 ? e(f, {
                    attrs: c,
                    slots: o,
                    emit: l
                }) : e(f, null)), y = t.props ? c : Oi(c)
            }
        } catch (t) {
            ha.length = 0, xn(t, e, 1), v = W(pa)
        }
        let b = v;
        if (y && g !== !1) {
            let e = Object.keys(y),
                {
                    shapeFlag: t
                } = b;
            e.length && t & 7 && (a && e.some(s) && (y = ki(y, a)), b = Oa(b, y, !1, !0))
        }
        return n.dirs && (b = Oa(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && yr(ir(b.type) && vr(b) || b, n.transition), v = b, Un(_), v
    }

    function Di(e, t = !0) {
        let n;
        for (let t = 0; t < e.length; t++) {
            let r = e[t];
            if (Sa(r)) {
                if (r.type !== pa || r.children === `v-if`) {
                    if (n) return;
                    n = r
                }
            } else return
        }
        return n
    }
    var Oi = e => {
            let t;
            for (let n in e)(n === `class` || n === `style` || o(n)) && ((t ||= {})[n] = e[n]);
            return t
        },
        ki = (e, t) => {
            let n = {};
            for (let r in e) s(r) && r.slice(9) in t || (n[r] = e[r]);
            return n
        };

    function Ai(e, t, n) {
        let {
            props: r,
            children: i,
            component: a
        } = e, {
            props: o,
            children: s,
            patchFlag: c
        } = t, l = a.emitsOptions;
        if (t.dirs || t.transition) return !0;
        if (n && c >= 0) {
            if (c & 1024) return !0;
            if (c & 16) return r ? ji(r, o, l) : !!o;
            if (c & 8) {
                let e = t.dynamicProps;
                for (let t = 0; t < e.length; t++) {
                    let n = e[t];
                    if (Mi(o, r, n) && !Ti(l, n)) return !0
                }
            }
        } else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ji(r, o, l) : !!o;
        return !1
    }

    function ji(e, t, n) {
        let r = Object.keys(t);
        if (r.length !== Object.keys(e).length) return !0;
        for (let i = 0; i < r.length; i++) {
            let a = r[i];
            if (!d(e, a) || Mi(t, e, a) && !Ti(n, a)) return !0
        }
        return !1
    }

    function Mi(e, t, n) {
        let r = e[n],
            i = t[n];
        return n === `style` && y(r) && y(i) ? !ve(r, i) : r !== i
    }

    function Ni({
        vnode: e,
        parent: t,
        suspense: n
    }, r) {
        for (; t;) {
            let n = t.subTree;
            if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e)(e = t.vnode).el = r, t = t.parent;
            else break
        }
        n && n.activeBranch === e && (n.vnode.el = r)
    }
    var Pi = {},
        Fi = () => Object.create(Pi),
        Ii = e => Object.getPrototypeOf(e) === Pi;

    function Li(e, t, n, r = !1) {
        let i = {},
            a = Fi();
        e.propsDefaults = Object.create(null), zi(e, t, i, a);
        for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
        e.props = n ? r ? i : Vt(i) : e.type.props ? i : a, e.attrs = a
    }

    function Ri(e, t, n, r) {
        let {
            props: i,
            attrs: a,
            vnode: {
                patchFlag: o
            }
        } = e, s = I(i), [c] = e.propsOptions, l = !1;
        if ((r || o > 0) && !(o & 16)) {
            if (o & 8) {
                let n = e.vnode.dynamicProps;
                for (let r = 0; r < n.length; r++) {
                    let o = n[r];
                    if (Ti(e.emitsOptions, o)) continue;
                    let u = t[o];
                    if (c) {
                        if (d(a, o)) u !== a[o] && (a[o] = u, l = !0);
                        else {
                            let t = A(o);
                            i[t] = Bi(c, s, t, u, e, !1)
                        }
                    } else u !== a[o] && (a[o] = u, l = !0)
                }
            }
        } else {
            zi(e, t, i, a) && (l = !0);
            let r;
            for (let a in s) t && (d(t, a) || (r = j(a)) !== a && d(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Bi(c, s, a, void 0, e, !0)) : delete i[a]);
            if (a !== s)
                for (let e in a) t && d(t, e) || (delete a[e], l = !0)
        }
        l && it(e.attrs, `set`, ``)
    }

    function zi(e, t, r, i) {
        let [a, o] = e.propsOptions, s = !1, c;
        if (t)
            for (let n in t) {
                if (E(n)) continue;
                let l = t[n],
                    u;
                a && d(a, u = A(n)) ? !o || !o.includes(u) ? r[u] = l : (c ||= {})[u] = l : Ti(e.emitsOptions, n) || n in i && l === i[n] || (i[n] = l, s = !0)
            }
        if (o) {
            let t = I(r),
                i = c || n;
            for (let n = 0; n < o.length; n++) {
                let s = o[n];
                r[s] = Bi(a, t, s, i[s], e, !d(i, s))
            }
        }
        return s
    }

    function Bi(e, t, n, r, i, a) {
        let o = e[n];
        if (o != null) {
            let e = d(o, `default`);
            if (e && r === void 0) {
                let e = o.default;
                if (o.type !== Function && !o.skipFactory && g(e)) {
                    let {
                        propsDefaults: a
                    } = i;
                    if (n in a) r = a[n];
                    else {
                        let o = Ua(i);
                        r = a[n] = e.call(null, t), o()
                    }
                } else r = e;
                i.ce && i.ce._setProp(n, r)
            }
            o[0] && (a && !e ? r = !1 : o[1] && (r === `` || r === j(n)) && (r = !0))
        }
        return r
    }
    var Vi = new WeakMap;

    function Hi(e, t, i = !1) {
        let a = i ? Vi : t.propsCache,
            o = a.get(e);
        if (o) return o;
        let s = e.props,
            l = {},
            u = [],
            p = !1;
        if (!g(e)) {
            let n = e => {
                p = !0;
                let [n, r] = Hi(e, t, !0);
                c(l, n), r && u.push(...r)
            };
            !i && t.mixins.length && t.mixins.forEach(n), e.extends && n(e.extends), e.mixins && e.mixins.forEach(n)
        }
        if (!s && !p) return y(e) && a.set(e, r), r;
        if (f(s))
            for (let e = 0; e < s.length; e++) {
                let t = A(s[e]);
                Ui(t) && (l[t] = n)
            } else if (s)
                for (let e in s) {
                    let t = A(e);
                    if (Ui(t)) {
                        let n = s[e],
                            r = l[t] = f(n) || g(n) ? {
                                type: n
                            } : c({}, n),
                            i = r.type,
                            a = !1,
                            o = !0;
                        if (f(i))
                            for (let e = 0; e < i.length; ++e) {
                                let t = i[e],
                                    n = g(t) && t.name;
                                if (n === `Boolean`) {
                                    a = !0;
                                    break
                                }
                                n === `String` && (o = !1)
                            } else a = g(i) && i.name === `Boolean`;
                        r[0] = a, r[1] = o, (a || d(r, `default`)) && u.push(t)
                    }
                }
        let m = [l, u];
        return y(e) && a.set(e, m), m
    }

    function Ui(e) {
        return e[0] !== `$` && !E(e)
    }
    var Wi = e => e === `_` || e === `_ctx` || e === `$stable`,
        Gi = e => f(e) ? e.map(Aa) : [Aa(e)],
        Ki = (e, t, n) => {
            if (t._n) return t;
            let r = Wn((...e) => Gi(t(...e)), n);
            return r._c = !1, r
        },
        qi = (e, t, n) => {
            let r = e._ctx;
            for (let n in e) {
                if (Wi(n)) continue;
                let i = e[n];
                if (g(i)) t[n] = Ki(n, i, r);
                else if (i != null) {
                    let e = Gi(i);
                    t[n] = () => e
                }
            }
        },
        Ji = (e, t) => {
            let n = Gi(t);
            e.slots.default = () => n
        },
        Yi = (e, t, n) => {
            for (let r in t)(n || !Wi(r)) && (e[r] = t[r])
        },
        Xi = (e, t, n) => {
            let r = e.slots = Fi();
            if (e.vnode.shapeFlag & 32) {
                let e = t._;
                e ? (Yi(r, t, n), n && re(r, `_`, e, !0)) : qi(t, r)
            } else t && Ji(e, t)
        },
        Zi = (e, t, r) => {
            let {
                vnode: i,
                slots: a
            } = e, o = !0, s = n;
            if (i.shapeFlag & 32) {
                let e = t._;
                e ? r && e === 1 ? o = !1 : Yi(a, t, r) : (o = !t.$stable, qi(t, a)), s = t
            } else t && (Ji(e, t), s = {
                default: 1
            });
            if (o)
                for (let e in a) !Wi(e) && s[e] == null && delete a[e]
        },
        Qi = da;

    function $i(e) {
        return ea(e)
    }

    function ea(e, t) {
        let a = oe();
        a.__VUE__ = !0;
        let {
            insert: o,
            remove: s,
            patchProp: c,
            createElement: l,
            createText: u,
            createComment: d,
            setText: f,
            setElementText: p,
            parentNode: m,
            nextSibling: h,
            setScopeId: g = i,
            insertStaticContent: _
        } = e, v = (e, t, n, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
            if (e === t) return;
            e && !Ca(e, t) && (i = me(e), ue(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === r && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
            let {
                type: u,
                ref: d,
                shapeFlag: f
            } = t;
            switch (u) {
                case fa:
                    y(e, t, n, i);
                    break;
                case pa:
                    b(e, t, n, i);
                    break;
                case ma:
                    e ?? x(t, n, i, s);
                    break;
                case B:
                    j(e, t, n, i, a, o, s, c, l);
                    break;
                default:
                    f & 1 ? w(e, t, n, i, a, o, s, c, l) : f & 6 ? M(e, t, n, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, n, i, a, o, s, c, l, ge)
            }
            d != null && a ? Tr(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && Tr(e.ref, null, o, e, !0)
        }, y = (e, t, n, r) => {
            if (e == null) o(t.el = u(t.children), n, r);
            else {
                let n = t.el = e.el;
                t.children !== e.children && f(n, t.children)
            }
        }, b = (e, t, n, r) => {
            e == null ? o(t.el = d(t.children || ``), n, r) : t.el = e.el
        }, x = (e, t, n, r) => {
            [e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor)
        }, S = ({
            el: e,
            anchor: t
        }, n, r) => {
            let i;
            for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
            o(t, n, r)
        }, C = ({
            el: e,
            anchor: t
        }) => {
            let n;
            for (; e && e !== t;) n = h(e), s(e), e = n;
            s(t)
        }, w = (e, t, n, r, i, a, o, s, c) => {
            if (t.type === `svg` ? o = `svg` : t.type === `math` && (o = `mathml`), e == null) T(t, n, r, i, a, o, s, c);
            else {
                let n = e.el && e.el._isVueCE ? e.el : null;
                try {
                    n && n._beginPatch(), k(e, t, i, a, o, s, c)
                } finally {
                    n && n._endPatch()
                }
            }
        }, T = (e, t, n, r, i, a, s, u) => {
            let d, f, {
                props: m,
                shapeFlag: h,
                transition: g,
                dirs: _
            } = e;
            if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, ta(e, a), s, u), _ && Kn(e, null, r, `created`), D(d, e, e.scopeId, s, r), m) {
                for (let e in m) e !== `value` && !E(e) && c(d, e, null, m[e], a, r);
                `value` in m && c(d, `value`, null, m.value, a), (f = m.onVnodeBeforeMount) && Pa(f, r, e)
            }
            _ && Kn(e, null, r, `beforeMount`);
            let v = ra(i, g);
            v ? g.beforeEnter(d) : g && !g.persisted && (d[ua] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && Qi(() => {
                try {
                    f && Pa(f, r, e), v && g.enter(d), _ && Kn(e, null, r, `mounted`)
                } finally {}
            }, i)
        }, D = (e, t, n, r, i) => {
            if (n && g(e, n), r)
                for (let t = 0; t < r.length; t++) g(e, r[t]);
            if (i) {
                let n = i.subTree;
                if (t === n || la(n.type) && (n.ssContent === t || n.ssFallback === t)) {
                    let t = i.vnode;
                    D(e, t, t.scopeId, t.slotScopeIds, i.parent)
                }
            }
        }, O = (e, t, n, r, i, a, o, s, c = 0) => {
            for (let l = c; l < e.length; l++) {
                let c = e[l] = s ? ja(e[l]) : Aa(e[l]);
                v(null, c, t, n, r, i, a, o, s)
            }
        }, k = (e, t, r, i, a, o, s) => {
            let l = t.el = e.el,
                {
                    patchFlag: u,
                    dynamicChildren: d,
                    dirs: f
                } = t;
            u |= e.patchFlag & 16;
            let m = e.props || n,
                h = t.props || n,
                g;
            if (r && na(r, !1), (g = h.onVnodeBeforeUpdate) && Pa(g, r, t, e), f && Kn(t, e, r, `beforeUpdate`), r && na(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ``), d ? A(e.dynamicChildren, d, l, r, i, ta(t, a), o) : s || ae(e, t, l, null, r, i, ta(t, a), o, !1), u > 0) {
                if (u & 16) ee(l, m, h, r, a);
                else if (u & 2 && m.class !== h.class && c(l, `class`, null, h.class, a), u & 4 && c(l, `style`, m.style, h.style, a), u & 8) {
                    let e = t.dynamicProps;
                    for (let t = 0; t < e.length; t++) {
                        let n = e[t],
                            i = m[n],
                            o = h[n];
                        (o !== i || n === `value`) && c(l, n, i, o, a, r)
                    }
                }
                u & 1 && e.children !== t.children && p(l, t.children)
            } else !s && d == null && ee(l, m, h, r, a);
            ((g = h.onVnodeUpdated) || f) && Qi(() => {
                g && Pa(g, r, t, e), f && Kn(t, e, r, `updated`)
            }, i)
        }, A = (e, t, n, r, i, a, o) => {
            for (let s = 0; s < t.length; s++) {
                let c = e[s],
                    l = t[s],
                    u = c.el || ca(c),
                    d = u && (c.type === B || !Ca(c, l) || c.shapeFlag & 198) ? m(u) : n;
                v(c, l, d, null, r, i, a, o, !0)
            }
        }, ee = (e, t, r, i, a) => {
            if (t !== r) {
                if (t !== n)
                    for (let n in t) !E(n) && !(n in r) && c(e, n, t[n], null, a, i);
                for (let n in r) {
                    if (E(n)) continue;
                    let o = r[n],
                        s = t[n];
                    o !== s && n !== `value` && c(e, n, s, o, a, i)
                }
                `value` in r && c(e, `value`, t.value, r.value, a)
            }
        }, j = (e, t, n, r, i, a, s, c, l) => {
            let d = t.el = e ? e.el : u(``),
                f = t.anchor = e ? e.anchor : u(``),
                {
                    patchFlag: p,
                    dynamicChildren: m,
                    slotScopeIds: h
                } = t;
            h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && ia(e, t, !0)) : ae(e, t, n, f, i, a, s, c, l)
        }, M = (e, t, n, r, i, a, o, s, c) => {
            t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : te(t, n, r, i, a, o, c) : N(e, t, c)
        }, te = (e, t, n, r, i, a, o) => {
            let s = e.component = Ra(e, r, i);
            if (Or(e) && (s.ctx.renderer = ge), qa(s, !1, o), s.asyncDep) {
                if (i && i.registerDep(s, re, o, a), !e.el) {
                    let r = s.subTree = W(pa);
                    b(null, r, t, n), e.placeholder = r.el
                }
            } else re(s, e, t, n, i, a, o)
        }, N = (e, t, n) => {
            let r = t.component = e.component;
            if (Ai(e, t, n)) {
                if (r.asyncDep && !r.asyncResolved) {
                    t.el = e.el, t.placeholder = e.placeholder, ie(r, t, n);
                    return
                }
                r.next = t, r.update()
            } else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t
        }, re = (e, t, n, r, i, a, o) => {
            let s = () => {
                if (e.isMounted) {
                    let {
                        next: t,
                        bu: n,
                        u: r,
                        parent: s,
                        vnode: c
                    } = e;
                    {
                        let n = oa(e);
                        if (n) {
                            t && (t.el = c.el, ie(e, t, o)), n.asyncDep.then(() => {
                                let t = () => {
                                    e.job.flags & 8 || (i && i.pendingBranch ? Qi(t, i) : l())
                                };
                                t.flags = 48, Qi(t, i)
                            });
                            return
                        }
                    }
                    let u = t,
                        d;
                    na(e, !1), t ? (t.el = c.el, ie(e, t, o)) : t = c, n && ne(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Pa(d, s, t, c), na(e, !0);
                    let f = Ei(e),
                        p = e.subTree;
                    e.subTree = f, v(p, f, m(p.el || ca(p)), me(p), e, i, a), t.el = f.el, u === null && Ni(e, f.el), r && Qi(r, i), (d = t.props && t.props.onVnodeUpdated) && Qi(() => Pa(d, s, t, c), i)
                } else {
                    let o, {
                            el: s,
                            props: c
                        } = t,
                        {
                            bm: l,
                            m: u,
                            parent: d,
                            root: f,
                            type: p
                        } = e,
                        m = Dr(t);
                    if (na(e, !1), l && ne(l), !m && (o = c && c.onVnodeBeforeMount) && Pa(o, d, t), na(e, !0), s && ve) {
                        let t = () => {
                            e.subTree = Ei(e), ve(s, e.subTree, e, i, null)
                        };
                        m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t()
                    } else {
                        f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
                        let o = e.subTree = Ei(e);
                        v(null, o, n, r, e, i, a), t.el = o.el
                    }
                    if (u && Qi(u, i), !m && (o = c && c.onVnodeMounted)) {
                        let e = t;
                        Qi(() => Pa(o, d, e), i)
                    }(t.shapeFlag & 256 || d && Dr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Qi(e.a, i), e.isMounted = !0, t = n = r = null
                }
            };
            e.scope.on();
            let c = e.effect = new je(s);
            e.scope.off();
            let l = e.update = c.run.bind(c),
                u = e.job = c.runIfDirty.bind(c);
            u.i = e, u.id = e.uid, c.scheduler = () => Mn(u), na(e, !0), l()
        }, ie = (e, t, n) => {
            t.component = e;
            let r = e.vnode.props;
            e.vnode = t, e.next = null, Ri(e, t.props, r, n), Zi(e, t.children, n), Ke(), Fn(e), qe()
        }, ae = (e, t, n, r, i, a, o, s, c = !1) => {
            let l = e && e.children,
                u = e ? e.shapeFlag : 0,
                d = t.children,
                {
                    patchFlag: f,
                    shapeFlag: m
                } = t;
            if (f > 0) {
                if (f & 128) {
                    ce(l, d, n, r, i, a, o, s, c);
                    return
                }
                if (f & 256) {
                    se(l, d, n, r, i, a, o, s, c);
                    return
                }
            }
            m & 8 ? (u & 16 && pe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ce(l, d, n, r, i, a, o, s, c) : pe(l, i, a, !0) : (u & 8 && p(n, ``), m & 16 && O(d, n, r, i, a, o, s, c))
        }, se = (e, t, n, i, a, o, s, c, l) => {
            e ||= r, t ||= r;
            let u = e.length,
                d = t.length,
                f = Math.min(u, d),
                p = 0;
            for (; p < f; p++) {
                let r = t[p] = l ? ja(t[p]) : Aa(t[p]);
                v(e[p], r, n, null, a, o, s, c, l)
            }
            u > d ? pe(e, a, o, !0, !1, f) : O(t, n, i, a, o, s, c, l, f)
        }, ce = (e, t, n, i, a, o, s, c, l) => {
            let u = 0,
                d = t.length,
                f = e.length - 1,
                p = d - 1;
            for (; u <= f && u <= p;) {
                let r = e[u],
                    i = t[u] = l ? ja(t[u]) : Aa(t[u]);
                if (Ca(r, i)) v(r, i, n, null, a, o, s, c, l);
                else break;
                u++
            }
            for (; u <= f && u <= p;) {
                let r = e[f],
                    i = t[p] = l ? ja(t[p]) : Aa(t[p]);
                if (Ca(r, i)) v(r, i, n, null, a, o, s, c, l);
                else break;
                f--, p--
            }
            if (u > f) {
                if (u <= p) {
                    let e = p + 1,
                        r = e < d ? t[e].el : i;
                    for (; u <= p;) v(null, t[u] = l ? ja(t[u]) : Aa(t[u]), n, r, a, o, s, c, l), u++
                }
            } else if (u > p)
                for (; u <= f;) ue(e[u], a, o, !0), u++;
            else {
                let m = u,
                    h = u,
                    g = new Map;
                for (u = h; u <= p; u++) {
                    let e = t[u] = l ? ja(t[u]) : Aa(t[u]);
                    e.key != null && g.set(e.key, u)
                }
                let _, y = 0,
                    b = p - h + 1,
                    x = !1,
                    S = 0,
                    C = Array(b);
                for (u = 0; u < b; u++) C[u] = 0;
                for (u = m; u <= f; u++) {
                    let r = e[u];
                    if (y >= b) {
                        ue(r, a, o, !0);
                        continue
                    }
                    let i;
                    if (r.key != null) i = g.get(r.key);
                    else
                        for (_ = h; _ <= p; _++)
                            if (C[_ - h] === 0 && Ca(r, t[_])) {
                                i = _;
                                break
                            } i === void 0 ? ue(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++)
                }
                let w = x ? aa(C) : r;
                for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
                    let e = h + u,
                        r = t[e],
                        f = t[e + 1],
                        p = e + 1 < d ? f.el || ca(f) : i;
                    C[u] === 0 ? v(null, r, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? le(r, n, p, 2) : _--)
                }
            }
        }, le = (e, t, n, r, i = null) => {
            let {
                el: a,
                type: c,
                transition: l,
                children: u,
                shapeFlag: d
            } = e;
            if (d & 6) le(e.component.subTree, t, n, r);
            else if (d & 128) e.suspense.move(t, n, r);
            else if (d & 64) c.move(e, t, n, ge);
            else if (c === B) {
                o(a, t, n);
                for (let e = 0; e < u.length; e++) le(u[e], t, n, r);
                o(e.anchor, t, n)
            } else if (c === ma) S(e, t, n);
            else if (r !== 2 && d & 1 && l) {
                if (r === 0) l.persisted && !a[gr] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), Qi(() => l.enter(a), i));
                else {
                    let {
                        leave: r,
                        delayLeave: i,
                        afterLeave: c
                    } = l, u = () => {
                        e.ctx.isUnmounted ? s(a) : o(a, t, n)
                    }, d = () => {
                        let e = a._isLeaving || !!a[gr];
                        a._isLeaving && a[gr](!0), l.persisted && !e ? u() : r(a, () => {
                            u(), c && c()
                        })
                    };
                    i ? i(a, u, d) : d()
                }
            } else o(a, t, n)
        }, ue = (e, t, n, r = !1, i = !1) => {
            let {
                type: a,
                props: o,
                ref: s,
                children: c,
                dynamicChildren: l,
                shapeFlag: u,
                patchFlag: d,
                dirs: f,
                cacheIndex: p,
                memo: m
            } = e;
            if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ke(), Tr(s, null, n, e, !0), qe()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
            let h = u & 1 && f,
                g = !Dr(e),
                _;
            if (g && (_ = o && o.onVnodeBeforeUnmount) && Pa(_, t, e), u & 6) fe(e.component, n, r);
            else {
                if (u & 128) {
                    e.suspense.unmount(n, r);
                    return
                }
                h && Kn(e, null, t, `beforeUnmount`), u & 64 ? e.type.remove(e, t, n, ge, r) : l && !l.hasOnce && (a !== B || d > 0 && d & 64) ? pe(l, t, n, !1, !0) : (a === B && d & 384 || !i && u & 16) && pe(c, t, n), r && de(e)
            }
            let v = m != null && p == null;
            (g && (_ = o && o.onVnodeUnmounted) || h || v) && Qi(() => {
                _ && Pa(_, t, e), h && Kn(e, null, t, `unmounted`), v && (e.el = null)
            }, n)
        }, de = e => {
            let {
                type: t,
                el: n,
                anchor: r,
                transition: i
            } = e, a = t === B;
            if (a && !i) {
                P(n, r);
                return
            }
            if (t === ma) {
                C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
                return
            }
            let o = a ? br(e) : e,
                c = () => {
                    a ? m(n) && P(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave()
                };
            if (o && o.shapeFlag & 1 && i && !i.persisted) {
                let {
                    leave: e,
                    delayLeave: t
                } = i, n = o.el, r = () => e(n, c);
                t ? t(n, c, r) : r()
            } else c()
        }, P = (e, t) => {
            let n;
            for (; e !== t;) n = h(e), s(e), e = n;
            s(t)
        }, fe = (e, t, n) => {
            let {
                bum: r,
                scope: i,
                job: a,
                subTree: o,
                um: s,
                m: c,
                a: l
            } = e;
            sa(c), sa(l), r && ne(r), i.stop(), a ? (a.flags |= 8, ue(o, e, t, n)) : o && (o.transition = e.vnode.transition, ue(o, e, t, n)), s && Qi(s, t);
            let u = () => {
                e.isUnmounted = !0
            };
            u.flags = 16, Qi(u, t)
        }, pe = (e, t, n, r = !1, i = !1, a = 0) => {
            for (let o = a; o < e.length; o++) ue(e[o], t, n, r, i)
        }, me = e => {
            if (e.shapeFlag & 6) return me(e.component.subTree);
            if (e.shapeFlag & 128) return e.suspense.next();
            let t = h(e.anchor || e.el),
                n = t && t[rr];
            return n ? h(n) : t
        }, he = (e, t, n) => {
            Rn(() => {
                e == null ? t._vnode && ue(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e
            }, e && t._vnode ? void 0 : e && e.component ? e.component.uid : La())
        }, ge = {
            p: v,
            um: ue,
            m: le,
            r: de,
            mt: te,
            mc: O,
            pc: ae,
            pbc: A,
            n: me,
            o: e
        }, _e, ve;
        return t && ([_e, ve] = t(ge)), {
            render: he,
            hydrate: _e,
            createApp: yi(he, _e)
        }
    }

    function ta({
        type: e,
        props: t
    }, n) {
        return n === `svg` && e === `foreignObject` || n === `mathml` && e === `annotation-xml` && t && t.encoding && t.encoding.includes(`html`) ? void 0 : n
    }

    function na({
        effect: e,
        job: t
    }, n) {
        n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5)
    }

    function ra(e, t) {
        return (!e || e && !e.pendingBranch) && t && !t.persisted
    }

    function ia(e, t, n = !1) {
        let r = e.children,
            i = t.children;
        if (f(r) && f(i))
            for (let e = 0; e < r.length; e++) {
                let t = r[e],
                    a = i[e];
                a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ja(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ia(t, a)), a.type === fa && (a.patchFlag === -1 && (a = i[e] = ja(a)), a.el = t.el), a.type === pa && !a.el && (a.el = t.el)
            }
    }

    function aa(e) {
        let t = e.slice(),
            n = [0],
            r, i, a, o, s, c = e.length;
        for (r = 0; r < c; r++) {
            let c = e[r];
            if (c !== 0) {
                if (i = n[n.length - 1], e[i] < c) {
                    t[r] = i, n.push(r);
                    continue
                }
                for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
                c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r)
            }
        }
        for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
        return n
    }

    function oa(e) {
        let t = e.subTree.component;
        if (t) return t.asyncDep && !t.asyncResolved ? t : oa(t)
    }

    function sa(e) {
        if (e)
            for (let t = 0; t < e.length; t++) e[t].flags |= 8
    }

    function ca(e) {
        if (e.placeholder) return e.placeholder;
        let t = e.component;
        if (t) return ca(t.subTree);
        let n = e.suspense;
        return n && n.activeBranch ? ca(n.activeBranch) : null
    }
    var la = e => e.__isSuspense,
        ua = Symbol(`_deferredEnter`);

    function da(e, t) {
        t && t.pendingBranch ? f(e) ? t.effects.push(...e) : t.effects.push(e) : Pn(e)
    }
    var B = Symbol.for(`v-fgt`),
        fa = Symbol.for(`v-txt`),
        pa = Symbol.for(`v-cmt`),
        ma = Symbol.for(`v-stc`),
        ha = [],
        ga = null;

    function V(e = !1) {
        ha.push(ga = e ? null : [])
    }

    function _a() {
        ha.pop(), ga = ha[ha.length - 1] || null
    }
    var va = 1;

    function ya(e, t = !1) {
        va += e, e < 0 && ga && t && (ga.hasOnce = !0)
    }

    function ba(e) {
        return e.dynamicChildren = va > 0 ? ga || r : null, _a(), va > 0 && ga && ga.push(e), e
    }

    function H(e, t, n, r, i, a) {
        return ba(U(e, t, n, r, i, a, !0))
    }

    function xa(e, t, n, r, i) {
        return ba(W(e, t, n, r, i, !0))
    }

    function Sa(e) {
        return e ? e.__v_isVNode === !0 : !1
    }

    function Ca(e, t) {
        return e.type === t.type && e.key === t.key
    }
    var wa = ({
            key: e
        }) => e ?? null,
        Ta = ({
            ref: e,
            ref_key: t,
            ref_for: n
        }) => (typeof e == `number` && (e = `` + e), e == null ? null : _(e) || Zt(e) || g(e) ? {
            i: Vn,
            r: e,
            k: t,
            f: !!n
        } : e);

    function U(e, t = null, n = null, r = 0, i = null, a = e === B ? 0 : 1, o = !1, s = !1) {
        let c = {
            __v_isVNode: !0,
            __v_skip: !0,
            type: e,
            props: t,
            key: t && wa(t),
            ref: t && Ta(t),
            scopeId: Hn,
            slotScopeIds: null,
            children: n,
            component: null,
            suspense: null,
            ssContent: null,
            ssFallback: null,
            dirs: null,
            transition: null,
            el: null,
            anchor: null,
            target: null,
            targetStart: null,
            targetAnchor: null,
            staticCount: 0,
            shapeFlag: a,
            patchFlag: r,
            dynamicProps: i,
            dynamicChildren: null,
            appContext: null,
            ctx: Vn
        };
        return s ? (Ma(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), va > 0 && !o && ga && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && ga.push(c), c
    }
    var W = Ea;

    function Ea(e, t = null, n = null, r = 0, i = null, a = !1) {
        if (e && e !== qr || (e = pa), Sa(e)) {
            let r = Oa(e, t, !0);
            return n && Ma(r, n), va > 0 && !a && ga && (r.shapeFlag & 6 ? ga[ga.indexOf(e)] = r : ga.push(r)), r.patchFlag = -2, r
        }
        if (io(e) && (e = e.__vccOpts), t) {
            t = Da(t);
            let {
                class: e,
                style: n
            } = t;
            e && !_(e) && (t.class = P(e)), y(n) && (qt(n) && !f(n) && (n = c({}, n)), t.style = se(n))
        }
        let o = _(e) ? 1 : la(e) ? 128 : ir(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
        return U(e, t, n, r, i, o, a, !0)
    }

    function Da(e) {
        return e ? qt(e) ? c({}, e) : Ii(e) ? c({}, e[$a] || e) : e : null
    }

    function Oa(e, t, n = !1, r = !1) {
        let {
            props: i,
            ref: a,
            patchFlag: o,
            children: s,
            transition: c
        } = e, l = t ? Na(i || {}, t) : i, u = {
            __v_isVNode: !0,
            __v_skip: !0,
            type: e.type,
            props: l,
            key: l && wa(l),
            ref: t && t.ref ? n && a ? f(a) ? a.concat(Ta(t)) : [a, Ta(t)] : Ta(t) : a,
            scopeId: e.scopeId,
            slotScopeIds: e.slotScopeIds,
            children: s,
            target: e.target,
            targetStart: e.targetStart,
            targetAnchor: e.targetAnchor,
            staticCount: e.staticCount,
            shapeFlag: e.shapeFlag,
            patchFlag: t && e.type !== B ? o === -1 ? 16 : o | 16 : o,
            dynamicProps: e.dynamicProps,
            dynamicChildren: e.dynamicChildren,
            appContext: e.appContext,
            dirs: e.dirs,
            transition: c,
            component: e.component,
            suspense: e.suspense,
            ssContent: e.ssContent && Oa(e.ssContent),
            ssFallback: e.ssFallback && Oa(e.ssFallback),
            placeholder: e.placeholder,
            el: e.el,
            anchor: e.anchor,
            ctx: e.ctx,
            ce: e.ce,
            cacheIndex: e.cacheIndex
        };
        return c && r && yr(u, c.clone(u)), u
    }

    function G(e = ` `, t = 0) {
        return W(fa, null, e, t)
    }

    function ka(e, t) {
        let n = W(ma, null, e);
        return n.staticCount = t, n
    }

    function K(e = ``, t = !1) {
        return t ? (V(), xa(pa, null, e)) : W(pa, null, e)
    }

    function Aa(e) {
        return e == null || typeof e == `boolean` ? W(pa) : f(e) ? W(B, null, e.slice()) : Sa(e) ? ja(e) : W(fa, null, String(e))
    }

    function ja(e) {
        return e.el === null && e.patchFlag !== -1 || e.memo ? e : Oa(e)
    }

    function Ma(e, t) {
        let n = 0,
            {
                shapeFlag: r
            } = e;
        if (t == null) t = null;
        else if (f(t)) n = 16;
        else if (typeof t == `object`) {
            if (r & 65) {
                let n = t.default;
                n && (n._c && (n._d = !1), Ma(e, n()), n._c && (n._d = !0));
                return
            } {
                n = 32;
                let r = t._;
                !r && !Ii(t) ? t._ctx = Vn : r === 3 && Vn && (Vn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024))
            }
        } else if (g(t)) {
            if (r & 65) {
                Ma(e, {
                    default: t
                });
                return
            }
            t = {
                default: t,
                _ctx: Vn
            }, n = 32
        } else t = String(t), r & 64 ? (n = 16, t = [G(t)]) : n = 8;
        e.children = t, e.shapeFlag |= n
    }

    function Na(...e) {
        let t = {};
        for (let n = 0; n < e.length; n++) {
            let r = e[n];
            for (let e in r)
                if (e === `class`) t.class !== r.class && (t.class = P([t.class, r.class]));
                else if (e === `style`) t.style = se([t.style, r.style]);
            else if (o(e)) {
                let n = t[e],
                    i = r[e];
                i && n !== i && !(f(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !s(e) && (t[e] = i)
            } else e !== `` && (t[e] = r[e])
        }
        return t
    }

    function Pa(e, t, n, r = null) {
        bn(e, t, 7, [n, r])
    }
    var Fa = _i(),
        Ia = 0;

    function La() {
        return Ia
    }

    function Ra(e, t, r) {
        let i = e.type,
            a = (t ? t.appContext : e.appContext) || Fa,
            o = {
                uid: Ia++,
                vnode: e,
                type: i,
                parent: t,
                appContext: a,
                root: null,
                next: null,
                subTree: null,
                effect: null,
                update: null,
                job: null,
                scope: new Te(!0),
                render: null,
                proxy: null,
                exposed: null,
                exposeProxy: null,
                withProxy: null,
                provides: t ? t.provides : Object.create(a.provides),
                ids: t ? t.ids : [``, 0, 0],
                accessCache: null,
                renderCache: [],
                components: null,
                directives: null,
                propsOptions: Hi(i, a),
                emitsOptions: wi(i, a),
                emit: null,
                emitted: null,
                propsDefaults: n,
                inheritAttrs: i.inheritAttrs,
                ctx: n,
                data: n,
                props: n,
                attrs: n,
                slots: n,
                refs: n,
                setupState: n,
                setupContext: null,
                suspense: r,
                suspenseId: r ? r.pendingId : 0,
                asyncDep: null,
                asyncResolved: !1,
                isMounted: !1,
                isUnmounted: !1,
                isDeactivated: !1,
                bc: null,
                c: null,
                bm: null,
                m: null,
                bu: null,
                u: null,
                um: null,
                bum: null,
                da: null,
                a: null,
                rtg: null,
                rtc: null,
                ec: null,
                sp: null
            };
        return o.ctx = {
            _: o
        }, o.root = t ? t.root : o, o.emit = Si.bind(null, o), e.ce && e.ce(o), o
    }
    var za = null,
        Ba = () => za || Vn,
        Va, Ha;
    {
        let e = oe(),
            t = (t, n) => {
                let r;
                return (r = e[t]) || (r = e[t] = []), r.push(n), e => {
                    r.length > 1 ? r.forEach(t => t(e)) : r[0](e)
                }
            };
        Va = t(`__VUE_INSTANCE_SETTERS__`, e => za = e), Ha = t(`__VUE_SSR_SETTERS__`, e => Ka = e)
    }
    var Ua = e => {
            let t = za;
            return Va(e), e.scope.on(), () => {
                e.scope.off(), Va(t)
            }
        },
        Wa = () => {
            za && za.scope.off(), Va(null)
        };

    function Ga(e) {
        return e.vnode.shapeFlag & 4
    }
    var Ka = !1;

    function qa(e, t = !1, n = !1) {
        t && Ha(t);
        let {
            props: r,
            children: i
        } = e.vnode, a = Ga(e);
        Li(e, r, a, t), Xi(e, i, n || t);
        let o = a ? Ja(e, t) : void 0;
        return t && Ha(!1), o
    }

    function Ja(e, t) {
        let n = e.type;
        e.accessCache = Object.create(null), e.proxy = new Proxy(e.ctx, ei);
        let {
            setup: r
        } = n;
        if (r) {
            Ke();
            let n = e.setupContext = r.length > 1 ? to(e) : null,
                i = Ua(e),
                a = yn(r, e, 0, [e.props, n]),
                o = b(a);
            if (qe(), i(), (o || e.sp) && !Dr(e) && Sr(e), o) {
                if (a.then(Wa, Wa), t) return a.then(n => {
                    Ha(!0);
                    try {
                        Ya(e, n, t)
                    } finally {
                        Ha(!1)
                    }
                }).catch(t => {
                    xn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t(`<!---->`)
                });
                e.asyncDep = a
            } else Ya(e, a, t)
        } else Qa(e, t)
    }

    function Ya(e, t, n) {
        g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = an(t)), Qa(e, n)
    }
    var Xa, Za;

    function Qa(e, t, n) {
        let r = e.type;
        if (!e.render) {
            if (!t && Xa && !r.render) {
                let t = r.template || si(e).template;
                if (t) {
                    let {
                        isCustomElement: n,
                        compilerOptions: i
                    } = e.appContext.config, {
                        delimiters: a,
                        compilerOptions: o
                    } = r;
                    r.render = Xa(t, c(c({
                        isCustomElement: n,
                        delimiters: a
                    }, i), o))
                }
            }
            e.render = r.render || i, Za && Za(e)
        } {
            let t = Ua(e);
            Ke();
            try {
                ri(e)
            } finally {
                qe(), t()
            }
        }
    }
    var $a = Symbol(),
        eo = {
            get(e, t) {
                return rt(e, `get`, ``), t === $a ? e : e[t]
            }
        };

    function to(e) {
        return {
            attrs: new Proxy(e.attrs, eo),
            slots: e.slots,
            emit: e.emit,
            expose: t => {
                e.exposed = t || {}
            }
        }
    }

    function no(e) {
        return e.exposed ? e.exposeProxy ||= new Proxy(an(Jt(e.exposed)), {
            get(t, n) {
                if (n in t) return t[n];
                if (n in Qr) return Qr[n](e)
            },
            has(e, t) {
                return t in e || t in Qr
            }
        }) : e.proxy
    }

    function ro(e, t = !0) {
        return g(e) ? e.displayName || e.name : e.name || t && e.__name
    }

    function io(e) {
        return g(e) && `__vccOpts` in e
    }
    var q = (e, t) => fn(e, t, Ka),
        ao = `3.5.46`,
        oo = void 0,
        so = typeof window < `u` && window.trustedTypes;
    if (so) try {
        oo = so.createPolicy(`vue`, {
            createHTML: e => e
        })
    } catch {}
    var co = oo ? e => oo.createHTML(e) : e => e,
        lo = `http://www.w3.org/2000/svg`,
        uo = `http://www.w3.org/1998/Math/MathML`,
        fo = typeof document < `u` ? document : null,
        po = fo && fo.createElement(`template`),
        mo = {
            insert: (e, t, n) => {
                t.insertBefore(e, n || null)
            },
            remove: e => {
                let t = e.parentNode;
                t && t.removeChild(e)
            },
            createElement: (e, t, n, r) => {
                let i = t === `svg` ? fo.createElementNS(lo, e) : t === `mathml` ? fo.createElementNS(uo, e) : n ? fo.createElement(e, {
                    is: n
                }) : fo.createElement(e);
                return e === `select` && r && r.multiple != null && i.setAttribute(`multiple`, r.multiple), i
            },
            createText: e => fo.createTextNode(e),
            createComment: e => fo.createComment(e),
            setText: (e, t) => {
                e.nodeValue = t
            },
            setElementText: (e, t) => {
                e.textContent = t
            },
            parentNode: e => e.parentNode,
            nextSibling: e => e.nextSibling,
            querySelector: e => fo.querySelector(e),
            setScopeId(e, t) {
                e.setAttribute(t, ``)
            },
            insertStaticContent(e, t, n, r, i, a) {
                let o = n ? n.previousSibling : t.lastChild;
                if (i && (i === a || i.nextSibling))
                    for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
                else {
                    po.innerHTML = co(r === `svg` ? `<svg>${e}</svg>` : r === `mathml` ? `<math>${e}</math>` : e);
                    let i = po.content;
                    if (r === `svg` || r === `mathml`) {
                        let e = i.firstChild;
                        for (; e.firstChild;) i.appendChild(e.firstChild);
                        i.removeChild(e)
                    }
                    t.insertBefore(i, n)
                }
                return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild]
            }
        },
        ho = Symbol(`_vtc`);

    function go(e, t, n) {
        let r = e[ho];
        r && (t = (t ? [t, ...r] : [...r]).join(` `)), t == null ? e.removeAttribute(`class`) : n ? e.setAttribute(`class`, t) : e.className = t
    }
    var _o = Symbol(`_vod`),
        vo = Symbol(`_vsh`),
        yo = Symbol(``),
        bo = /(?:^|;)\s*display\s*:/;

    function xo(e, t, n) {
        let r = e.style,
            i = _(n),
            a = !1;
        if (n && !i) {
            if (t) {
                if (_(t))
                    for (let e of t.split(`;`)) {
                        let t = e.slice(0, e.indexOf(`:`)).trim();
                        n[t] ?? Co(r, t, ``)
                    } else
                        for (let e in t) n[e] ?? Co(r, e, ``)
            }
            for (let i in n) {
                i === `display` && (a = !0);
                let o = n[i];
                o == null ? Co(r, i, ``) : Do(e, i, !_(t) && t ? t[i] : void 0, o) || Co(r, i, o)
            }
        } else if (i) {
            if (t !== n) {
                let e = r[yo];
                e && (n += `;` + e), r.cssText = n, a = bo.test(n)
            }
        } else t && e.removeAttribute(`style`);
        _o in e && (i && t === n || (e[_o] = a ? r.display : ``), e[vo] && (r.display = `none`))
    }
    var So = /\s*!important$/;

    function Co(e, t, n) {
        if (f(n)) n.forEach(n => Co(e, t, n));
        else if (n ??= ``, t.startsWith(`--`)) So.test(n) ? e.setProperty(t, n.replace(So, ``), `important`) : e.setProperty(t, n);
        else {
            let r = Eo(e, t);
            So.test(n) ? e.setProperty(j(r), n.replace(So, ``), `important`) : e[r] = n
        }
    }
    var wo = [`Webkit`, `Moz`, `ms`],
        To = {};

    function Eo(e, t) {
        let n = To[t];
        if (n) return n;
        let r = A(t);
        if (r !== `filter` && r in e) return To[t] = r;
        r = M(r);
        for (let n = 0; n < wo.length; n++) {
            let i = wo[n] + r;
            if (i in e) return To[t] = i
        }
        return t
    }

    function Do(e, t, n, r) {
        return e.tagName === `TEXTAREA` && (t === `width` || t === `height`) && _(r) && n === r
    }
    var Oo = `http://www.w3.org/1999/xlink`;

    function ko(e, t, n, r, i, a = fe(t)) {
        r && t.startsWith(`xlink:`) ? n == null ? e.removeAttributeNS(Oo, t.slice(6, t.length)) : e.setAttributeNS(Oo, t, n) : n == null || a && !pe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? `` : v(n) ? String(n) : n)
    }

    function Ao(e, t, n, r, i) {
        if (t === `innerHTML` || t === `textContent`) {
            n != null && (e[t] = t === `innerHTML` ? co(n) : n);
            return
        }
        let a = e.tagName;
        if (t === `value` && a !== `PROGRESS` && !a.includes(`-`)) {
            let r = a === `OPTION` ? e.getAttribute(`value`) || `` : e.value,
                i = n == null ? e.type === `checkbox` ? `on` : `` : String(n);
            r === i && `_value` in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
            return
        }
        let o = !1;
        if (n === `` || n == null) {
            let r = typeof e[t];
            r === `boolean` ? n = pe(n) : n == null && r === `string` ? (n = ``, o = !0) : r === `number` && (n = 0, o = !0)
        }
        try {
            e[t] = n
        } catch {}
        o && e.removeAttribute(i || t)
    }

    function jo(e, t, n, r) {
        e.addEventListener(t, n, r)
    }

    function Mo(e, t, n, r) {
        e.removeEventListener(t, n, r)
    }
    var No = Symbol(`_vei`);

    function Po(e, t, n, r, i = null) {
        let a = e[No] || (e[No] = {}),
            o = a[t];
        if (r && o) o.value = r;
        else {
            let [n, s] = Lo(t);
            r ? jo(e, n, a[t] = Vo(r, i), s) : o && (Mo(e, n, o, s), a[t] = void 0)
        }
    }
    var Fo = /(Once|Passive|Capture)$/,
        Io = /^on:?(?:Once|Passive|Capture)$/;

    function Lo(e) {
        let t, n;
        for (;
            (n = e.match(Fo)) && !Io.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
        return [e[2] === `:` ? e.slice(3) : j(e.slice(2)), t]
    }
    var Ro = 0,
        zo = Promise.resolve(),
        Bo = () => Ro ||= (zo.then(() => Ro = 0), Date.now());

    function Vo(e, t) {
        let n = e => {
            if (!e._vts) e._vts = Date.now();
            else if (e._vts <= n.attached) return;
            let r = n.value;
            if (f(r)) {
                let n = e.stopImmediatePropagation;
                e.stopImmediatePropagation = () => {
                    n.call(e), e._stopped = !0
                };
                let i = r.slice(),
                    a = [e];
                for (let n = 0; n < i.length && !e._stopped; n++) {
                    let e = i[n];
                    e && bn(e, t, 5, a)
                }
            } else bn(r, t, 5, [e])
        };
        return n.value = e, n.attached = Bo(), n
    }
    var Ho = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123,
        Uo = (e, t, n, r, i, a) => {
            let c = i === `svg`;
            t === `class` ? go(e, r, c) : t === `style` ? xo(e, n, r) : o(t) ? s(t) || Po(e, t, n, r, a) : (t[0] === `.` ? (t = t.slice(1), 1) : t[0] === `^` ? (t = t.slice(1), 0) : Wo(e, t, r, c)) ? (Ao(e, t, r), e.tagName.includes(`-`) || t !== `value` && t !== `checked` && t !== `selected` || ko(e, t, r, c, a, t !== `value`)) : e._isVueCE && (Go(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Ao(e, A(t), r, a, t) : (t === `true-value` ? e._trueValue = r : t === `false-value` && (e._falseValue = r), ko(e, t, r, c))
        };

    function Wo(e, t, n, r) {
        if (r) return !!(t === `innerHTML` || t === `textContent` || t in e && Ho(t) && g(n));
        if (t === `spellcheck` || t === `draggable` || t === `translate` || t === `autocorrect` || t === `sandbox` && e.tagName === `IFRAME` || t === `form` || t === `list` && e.tagName === `INPUT` || t === `type` && e.tagName === `TEXTAREA`) return !1;
        if (t === `width` || t === `height`) {
            let t = e.tagName;
            if (t === `IMG` || t === `VIDEO` || t === `CANVAS` || t === `SOURCE`) return !1
        }
        return Ho(t) && _(n) ? !1 : t in e
    }

    function Go(e, t) {
        let n = e._def.props;
        if (!n) return !1;
        let r = A(t);
        return Array.isArray(n) ? n.some(e => A(e) === r) : Object.keys(n).some(e => A(e) === r)
    }
    var Ko = e => {
        let t = e.props[`onUpdate:modelValue`] || !1;
        return f(t) ? e => ne(t, e) : t
    };

    function qo(e) {
        e.target.composing = !0
    }

    function Jo(e) {
        let t = e.target;
        t.composing && (t.composing = !1, t.dispatchEvent(new Event(`input`)))
    }
    var Yo = Symbol(`_assign`),
        Xo = Symbol(`_initialValue`);

    function Zo(e, t, n) {
        return t && (e = e.trim()), n && (e = ie(e)), e
    }
    var Qo = {
            created(e, {
                modifiers: {
                    lazy: t,
                    trim: n,
                    number: r
                }
            }, i) {
                e.parentNode && (e.type === `text` ? e[Xo] = e.defaultValue.replace(/[\r\n]/g, ``) : e.type === `textarea` && (e[Xo] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Yo] = Ko(i);
                let a = r || i.props && i.props.type === `number`;
                jo(e, t ? `change` : `input`, t => {
                    t.target.composing || e[Yo](Zo(e.value, n, a))
                }), (n || a) && jo(e, `change`, () => {
                    e.value = Zo(e.value, n, a)
                }), t || (jo(e, `compositionstart`, qo), jo(e, `compositionend`, Jo), jo(e, `change`, Jo))
            },
            mounted(e, {
                value: t,
                modifiers: {
                    trim: n,
                    number: r
                }
            }) {
                let i = t ?? ``,
                    a = e[Xo];
                delete e[Xo], a !== void 0 && (e.type === `text` || e.type === `textarea`) && e.value !== a ? e[Yo](Zo(e.value, n, r)) : e.value = i
            },
            beforeUpdate(e, {
                value: t,
                oldValue: n,
                modifiers: {
                    lazy: r,
                    trim: i,
                    number: a
                }
            }, o) {
                if (e[Yo] = Ko(o), e.composing) return;
                let s = (a || e.type === `number`) && !/^0\d/.test(e.value) ? ie(e.value) : e.value,
                    c = t ?? ``;
                if (s === c) return;
                let l = e.getRootNode();
                (l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== `range` && (r && t === n || i && e.value.trim() === c) || (e.value = c)
            }
        },
        $o = {
            deep: !0,
            created(e, t, n) {
                e[Yo] = Ko(n), jo(e, `change`, () => {
                    let t = e._modelValue,
                        n = ts(e),
                        r = e.checked,
                        i = e[Yo];
                    if (f(t)) {
                        let e = ye(t, n),
                            a = e !== -1;
                        if (r && !a) i(t.concat(n));
                        else if (!r && a) {
                            let n = [...t];
                            n.splice(e, 1), i(n)
                        }
                    } else if (m(t)) {
                        let e = new Set(t);
                        r ? e.add(n) : e.delete(n), i(e)
                    } else i(ns(e, r))
                })
            },
            mounted: es,
            beforeUpdate(e, t, n) {
                e[Yo] = Ko(n), es(e, t, n)
            }
        };

    function es(e, {
        value: t,
        oldValue: n
    }, r) {
        e._modelValue = t;
        let i;
        if (f(t)) i = ye(t, r.props.value) > -1;
        else if (m(t)) i = t.has(r.props.value);
        else {
            if (t === n) return;
            i = ve(t, ns(e, !0))
        }
        e.checked !== i && (e.checked = i)
    }

    function ts(e) {
        return `_value` in e ? e._value : e.value
    }

    function ns(e, t) {
        let n = t ? `_trueValue` : `_falseValue`;
        return n in e ? e[n] : t
    }
    var rs = [`ctrl`, `shift`, `alt`, `meta`],
        is = {
            stop: e => e.stopPropagation(),
            prevent: e => e.preventDefault(),
            self: e => e.target !== e.currentTarget,
            ctrl: e => !e.ctrlKey,
            shift: e => !e.shiftKey,
            alt: e => !e.altKey,
            meta: e => !e.metaKey,
            left: e => `button` in e && e.button !== 0,
            middle: e => `button` in e && e.button !== 1,
            right: e => `button` in e && e.button !== 2,
            exact: (e, t) => rs.some(n => e[`${n}Key`] && !t.includes(n))
        },
        as = (e, t) => {
            if (!e) return e;
            let n = e._withMods ||= {},
                r = t.join(`.`);
            return n[r] || (n[r] = ((n, ...r) => {
                for (let e = 0; e < t.length; e++) {
                    let r = is[t[e]];
                    if (r && r(n, t)) return
                }
                return e(n, ...r)
            }))
        },
        os = c({
            patchProp: Uo
        }, mo),
        ss;

    function cs() {
        return ss ||= $i(os)
    }
    var ls = ((...e) => {
        let t = cs().createApp(...e),
            {
                mount: n
            } = t;
        return t.mount = e => {
            let r = ds(e);
            if (!r) return;
            let i = t._component;
            g(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = ``);
            let a = n(r, !1, us(r));
            return r instanceof Element && (r.removeAttribute(`v-cloak`), r.setAttribute(`data-v-app`, ``)), a
        }, t
    });

    function us(e) {
        if (e instanceof SVGElement) return `svg`;
        if (typeof MathMLElement == `function` && e instanceof MathMLElement) return `mathml`
    }

    function ds(e) {
        return _(e) ? document.querySelector(e) : e
    }
    var fs = typeof window < `u`,
        ps, ms = e => ps = e,
        hs = Symbol();

    function gs(e) {
        return e && typeof e == `object` && Object.prototype.toString.call(e) === `[object Object]` && typeof e.toJSON != `function`
    }
    var _s = typeof window == `object` && window.window === window ? window : typeof self == `object` && self.self === self ? self : typeof global == `object` && global.global === global ? global : typeof globalThis == `object` ? globalThis : {
        HTMLElement: null
    };

    function vs(e, {
        autoBom: t = !1
    } = {}) {
        return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob([`﻿`, e], {
            type: e.type
        }) : e
    }

    function ys(e, t, n) {
        let r = new XMLHttpRequest;
        r.open(`GET`, e), r.responseType = `blob`, r.onload = function() {
            ws(r.response, t, n)
        }, r.onerror = function() {
            console.error(`could not download file`)
        }, r.send()
    }

    function bs(e) {
        let t = new XMLHttpRequest;
        t.open(`HEAD`, e, !1);
        try {
            t.send()
        } catch {}
        return t.status >= 200 && t.status <= 299
    }

    function xs(e) {
        try {
            e.dispatchEvent(new MouseEvent(`click`))
        } catch {
            let t = new MouseEvent(`click`, {
                bubbles: !0,
                cancelable: !0,
                view: window,
                detail: 0,
                screenX: 80,
                screenY: 20,
                clientX: 80,
                clientY: 20,
                ctrlKey: !1,
                altKey: !1,
                shiftKey: !1,
                metaKey: !1,
                button: 0,
                relatedTarget: null
            });
            e.dispatchEvent(t)
        }
    }
    var Ss = typeof navigator == `object` ? navigator : {
            userAgent: ``
        },
        Cs = /Macintosh/.test(Ss.userAgent) && /AppleWebKit/.test(Ss.userAgent) && !/Safari/.test(Ss.userAgent),
        ws = fs ? typeof HTMLAnchorElement < `u` && `download` in HTMLAnchorElement.prototype && !Cs ? Ts : `msSaveOrOpenBlob` in Ss ? Es : Ds : () => {};

    function Ts(e, t = `download`, n) {
        let r = document.createElement(`a`);
        r.download = t, r.rel = `noopener`, typeof e == `string` ? (r.href = e, r.origin === location.origin ? xs(r) : bs(r.href) ? ys(e, t, n) : (r.target = `_blank`, xs(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
            URL.revokeObjectURL(r.href)
        }, 4e4), setTimeout(function() {
            xs(r)
        }, 0))
    }

    function Es(e, t = `download`, n) {
        if (typeof e == `string`) {
            if (bs(e)) ys(e, t, n);
            else {
                let t = document.createElement(`a`);
                t.href = e, t.target = `_blank`, setTimeout(function() {
                    xs(t)
                })
            }
        } else navigator.msSaveOrOpenBlob(vs(e, n), t)
    }

    function Ds(e, t, n, r) {
        if (r ||= open(``, `_blank`), r && (r.document.title = r.document.body.innerText = `downloading...`), typeof e == `string`) return ys(e, t, n);
        let i = e.type === `application/octet-stream`,
            a = /constructor/i.test(String(_s.HTMLElement)) || `safari` in _s,
            o = /CriOS\/[\d]+/.test(navigator.userAgent);
        if ((o || i && a || Cs) && typeof FileReader < `u`) {
            let t = new FileReader;
            t.onloadend = function() {
                let e = t.result;
                if (typeof e != `string`) throw r = null, Error(`Wrong reader.result type`);
                e = o ? e : e.replace(/^data:[^;]*;/, `data:attachment/file;`), r ? r.location.href = e : location.assign(e), r = null
            }, t.readAsDataURL(e)
        } else {
            let t = URL.createObjectURL(e);
            r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
                URL.revokeObjectURL(t)
            }, 4e4)
        }
    }
    var {
        assign: Os
    } = Object;

    function ks() {
        let e = Ee(!0),
            t = e.run(() => L({})),
            n = [],
            r = [],
            i = Jt({
                install(e) {
                    ms(i), i._a = e, e.provide(hs, i), e.config.globalProperties.$pinia = i, r.forEach(e => n.push(e)), r = []
                },
                use(e) {
                    return this._a ? n.push(e) : r.push(e), this
                },
                _p: n,
                _a: null,
                _e: e,
                _s: new Map,
                state: t
            });
        return i
    }
    var As = () => {};

    function js(e, t, n, r = As) {
        e.add(t);
        let i = () => {
            e.delete(t) && r()
        };
        return !n && De() && Oe(i), i
    }

    function Ms(e, ...t) {
        e.forEach(e => {
            e(...t)
        })
    }
    var Ns = e => e(),
        Ps = Symbol(),
        Fs = Symbol();

    function Is(e, t) {
        e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
        for (let n in t) {
            if (!Object.hasOwn(t, n)) continue;
            let r = t[n],
                i = e[n];
            if (gs(i) && gs(r) && Object.hasOwn(e, n) && !Zt(r) && !Wt(r)) {
                e[n] = Is(i, r);
                let t = I(e)[n];
                Zt(t) && Kt(t) && tn(t)
            } else e[n] = r
        }
        return e
    }
    var Ls = Symbol();

    function Rs(e) {
        return !e || typeof e != `object` || !Object.hasOwn(e, Ls)
    }
    var {
        assign: zs
    } = Object;

    function Bs(e) {
        return !!(Zt(e) && e.effect)
    }

    function Vs(e, t, n, r) {
        let {
            state: i,
            actions: a,
            getters: o
        } = t, s = n.state.value[e], c;

        function l() {
            return s || (n.state.value[e] = i ? i() : {}), zs(on(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = Jt(q(() => {
                ms(n);
                let t = n._s.get(e);
                return o[r].call(t, t)
            })), t), {}))
        }
        return c = Hs(e, l, t, n, r, !0), c
    }

    function Hs(e, t, n = {}, r, i, a) {
        let o, s = zs({
                actions: {}
            }, n),
            c = {
                deep: !0
            },
            l, u, d = new Set,
            f = new Set,
            p, m = r.state.value[e];
        !a && !m && (r.state.value[e] = {});
        let h;

        function g(t) {
            let n;
            l = u = !1, typeof t == `function` ? (t(r.state.value[e]), n = {
                type: `patch function`,
                storeId: e,
                events: p
            }) : (Is(r.state.value[e], t), n = {
                type: `patch object`,
                payload: t,
                storeId: e,
                events: p
            });
            let i = h = Symbol();
            An().then(() => {
                h === i && (l = !0)
            }), u = !0, Ms(d, n, r.state.value[e])
        }
        let _ = a ? function() {
            let {
                state: e
            } = n, t = e ? e() : {};
            this.$patch(e => {
                zs(e, t)
            })
        } : As;

        function v() {
            o.stop(), d.clear(), f.clear(), r._s.delete(e)
        }
        let y = (t, n = ``) => {
                if (Ps in t) return t[Fs] = n, t;
                let i = function() {
                    ms(r);
                    let n = Array.from(arguments),
                        a = new Set,
                        o = new Set;

                    function s(e) {
                        a.add(e)
                    }

                    function c(e) {
                        o.add(e)
                    }
                    Ms(f, {
                        args: n,
                        name: i[Fs],
                        store: b,
                        after: s,
                        onError: c
                    });
                    let l;
                    try {
                        l = t.apply(this && this.$id === e ? this : b, n)
                    } catch (e) {
                        throw Ms(o, e), e
                    }
                    return l instanceof Promise ? l.then(e => (Ms(a, e), e)).catch(e => (Ms(o, e), Promise.reject(e))) : (Ms(a, l), l)
                };
                return i[Ps] = !0, i[Fs] = n, i
            },
            b = Bt({
                _p: r,
                $id: e,
                $onAction: js.bind(null, f),
                $patch: g,
                $reset: _,
                $subscribe(t, n = {}) {
                    if (d.has(t)) return As;
                    let i = js(d, t, n.detached, () => a()),
                        a = o.run(() => z(() => r.state.value[e], r => {
                            (n.flush === `sync` ? u : l) && t({
                                storeId: e,
                                type: `direct`,
                                events: p
                            }, r)
                        }, zs({}, c, n)));
                    return i
                },
                $dispose: v
            });
        r._s.set(e, b);
        let x = (r._a && r._a.runWithContext || Ns)(() => r._e.run(() => (o = Ee()).run(() => t({
            action: y
        }))));
        for (let t in x) {
            let n = x[t];
            Zt(n) && !Bs(n) || Wt(n) ? a || (m && Rs(n) && (Zt(n) ? n.value = m[t] : ((n instanceof Set || n instanceof Map) && n.clear(), Is(n, m[t]))), r.state.value[e][t] = n) : typeof n == `function` && (x[t] = y(n, t), s.actions[t] = n)
        }
        return zs(b, x), zs(I(b), x), Object.defineProperty(b, "$state", {
            get: () => r.state.value[e],
            set: e => {
                g(t => {
                    zs(t, e)
                })
            }
        }), r._p.forEach(e => {
            let t = o.run(() => e({
                store: b,
                app: r._a,
                pinia: r,
                options: s
            }));
            zs(b, t)
        }), m && a && n.hydrate && n.hydrate(b.$state, m), l = !0, u = !0, b
    }

    function Us(e, t, n) {
        let r, i = typeof t == `function`;
        r = i ? n : t;

        function a(n, a) {
            let o = Yn();
            return n ||= o ? Jn(hs, null) : null, n && ms(n), n = ps, n._s.has(e) || (i ? Hs(e, t, r, n) : Vs(e, r, n)), n._s.get(e)
        }
        return a.$id = e, a
    }

    function J(e) {
        let t = I(e),
            n = {};
        for (let r in t) {
            let i = t[r];
            i?.effect ? n[r] = q({
                get: () => e[r],
                set(t) {
                    e[r] = t
                }
            }) : (Zt(i) || Wt(i)) && (n[r] = ln(e, r))
        }
        return n
    }

    function Ws(e, t) {
        (t == null || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r
    }

    function Gs(e) {
        if (Array.isArray(e)) return e
    }

    function Ks(e) {
        if (Array.isArray(e)) return Ws(e)
    }

    function qs(e, t) {
        if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
    }

    function Js(e, t) {
        for (var n = 0; n < t.length; n++) {
            var r = t[n];
            r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, ac(r.key), r)
        }
    }

    function Ys(e, t, n) {
        return t && Js(e.prototype, t), n && Js(e, n), Object.defineProperty(e, "prototype", {
            writable: !1
        }), e
    }

    function Xs(e, t) {
        var n = typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
        if (!n) {
            if (Array.isArray(e) || (n = sc(e)) || t && e && typeof e.length == `number`) {
                n && (e = n);
                var r = 0,
                    i = function() {};
                return {
                    s: i,
                    n: function() {
                        return r >= e.length ? {
                            done: !0
                        } : {
                            done: !1,
                            value: e[r++]
                        }
                    },
                    e: function(e) {
                        throw e
                    },
                    f: i
                }
            }
            throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
        }
        var a, o = !0,
            s = !1;
        return {
            s: function() {
                n = n.call(e)
            },
            n: function() {
                var e = n.next();
                return o = e.done, e
            },
            e: function(e) {
                s = !0, a = e
            },
            f: function() {
                try {
                    o || n.return == null || n.return()
                } finally {
                    if (s) throw a
                }
            }
        }
    }

    function Y(e, t, n) {
        return (t = ac(t)) in e ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = n, e
    }

    function Zs(e) {
        if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) return Array.from(e)
    }

    function Qs(e, t) {
        var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
        if (n != null) {
            var r, i, a, o, s = [],
                c = !0,
                l = !1;
            try {
                if (a = (n = n.call(e)).next, t === 0) {
                    if (Object(n) !== n) return;
                    c = !1
                } else
                    for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
            } catch (e) {
                l = !0, i = e
            } finally {
                try {
                    if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return
                } finally {
                    if (l) throw i
                }
            }
            return s
        }
    }

    function $s() {
        throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    }

    function ec() {
        throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    }

    function tc(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            t && (r = r.filter(function(t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable
            })), n.push.apply(n, r)
        }
        return n
    }

    function X(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t] == null ? {} : arguments[t];
            t % 2 ? tc(Object(n), !0).forEach(function(t) {
                Y(e, t, n[t])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : tc(Object(n)).forEach(function(t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
            })
        }
        return e
    }

    function nc(e, t) {
        return Gs(e) || Qs(e, t) || sc(e, t) || $s()
    }

    function rc(e) {
        return Ks(e) || Zs(e) || sc(e) || ec()
    }

    function ic(e, t) {
        if (typeof e != `object` || !e) return e;
        var n = e[Symbol.toPrimitive];
        if (n !== void 0) {
            var r = n.call(e, t || `default`);
            if (typeof r != `object`) return r;
            throw TypeError(`@@toPrimitive must return a primitive value.`)
        }
        return (t === `string` ? String : Number)(e)
    }

    function ac(e) {
        var t = ic(e, `string`);
        return typeof t == `symbol` ? t : t + ``
    }

    function oc(e) {
        "@babel/helpers - typeof";
        return oc = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
            return typeof e
        } : function(e) {
            return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
        }, oc(e)
    }

    function sc(e, t) {
        if (e) {
            if (typeof e == `string`) return Ws(e, t);
            var n = {}.toString.call(e).slice(8, -1);
            return n === `Object` && e.constructor && (n = e.constructor.name), n === `Map` || n === `Set` ? Array.from(e) : n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ws(e, t) : void 0
        }
    }
    var cc = function() {},
        lc = {},
        uc = {},
        dc = null,
        fc = {
            mark: cc,
            measure: cc
        };
    try {
        typeof window < `u` && (lc = window), typeof document < `u` && (uc = document), typeof MutationObserver < `u` && (dc = MutationObserver), typeof performance < `u` && (fc = performance)
    } catch {}
    var pc = (lc.navigator || {}).userAgent,
        mc = pc === void 0 ? `` : pc,
        hc = lc,
        gc = uc,
        _c = dc,
        vc = fc;
    hc.document;
    var yc = !!gc.documentElement && !!gc.head && typeof gc.addEventListener == `function` && typeof gc.createElement == `function`,
        bc = ~mc.indexOf(`MSIE`) || ~mc.indexOf(`Trident/`),
        xc, Sc = /fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/,
        Cc = /Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i,
        wc = {
            classic: {
                fa: `solid`,
                fas: `solid`,
                "fa-solid": `solid`,
                far: `regular`,
                "fa-regular": `regular`,
                fal: `light`,
                "fa-light": `light`,
                fat: `thin`,
                "fa-thin": `thin`,
                fab: `brands`,
                "fa-brands": `brands`
            },
            duotone: {
                fa: `solid`,
                fad: `solid`,
                "fa-solid": `solid`,
                "fa-duotone": `solid`,
                fadr: `regular`,
                "fa-regular": `regular`,
                fadl: `light`,
                "fa-light": `light`,
                fadt: `thin`,
                "fa-thin": `thin`
            },
            sharp: {
                fa: `solid`,
                fass: `solid`,
                "fa-solid": `solid`,
                fasr: `regular`,
                "fa-regular": `regular`,
                fasl: `light`,
                "fa-light": `light`,
                fast: `thin`,
                "fa-thin": `thin`
            },
            "sharp-duotone": {
                fa: `solid`,
                fasds: `solid`,
                "fa-solid": `solid`,
                fasdr: `regular`,
                "fa-regular": `regular`,
                fasdl: `light`,
                "fa-light": `light`,
                fasdt: `thin`,
                "fa-thin": `thin`
            },
            slab: {
                "fa-regular": `regular`,
                faslr: `regular`
            },
            "slab-press": {
                "fa-regular": `regular`,
                faslpr: `regular`
            },
            "slab-duo": {
                "fa-regular": `regular`,
                fasldr: `regular`
            },
            "slab-press-duo": {
                "fa-regular": `regular`,
                faslpdr: `regular`
            },
            thumbprint: {
                "fa-light": `light`,
                fatl: `light`
            },
            vellum: {
                "fa-solid": `solid`,
                favs: `solid`
            },
            pixel: {
                "fa-regular": `regular`,
                fapr: `regular`
            },
            mosaic: {
                "fa-solid": `solid`,
                fams: `solid`
            },
            whiteboard: {
                "fa-semibold": `semibold`,
                fawsb: `semibold`
            },
            notdog: {
                "fa-solid": `solid`,
                fans: `solid`
            },
            "notdog-duo": {
                "fa-solid": `solid`,
                fands: `solid`
            },
            etch: {
                "fa-solid": `solid`,
                faes: `solid`
            },
            graphite: {
                "fa-thin": `thin`,
                fagt: `thin`
            },
            jelly: {
                "fa-regular": `regular`,
                fajr: `regular`
            },
            "jelly-fill": {
                "fa-regular": `regular`,
                fajfr: `regular`
            },
            "jelly-duo": {
                "fa-regular": `regular`,
                fajdr: `regular`
            },
            chisel: {
                "fa-regular": `regular`,
                facr: `regular`
            },
            utility: {
                "fa-semibold": `semibold`,
                fausb: `semibold`
            },
            "utility-duo": {
                "fa-semibold": `semibold`,
                faudsb: `semibold`
            },
            "utility-fill": {
                "fa-semibold": `semibold`,
                faufsb: `semibold`
            }
        },
        Tc = {
            GROUP: `duotone-group`,
            SWAP_OPACITY: `swap-opacity`,
            PRIMARY: `primary`,
            SECONDARY: `secondary`
        },
        Ec = [`fa-classic`, `fa-duotone`, `fa-sharp`, `fa-sharp-duotone`, `fa-thumbprint`, `fa-whiteboard`, `fa-notdog`, `fa-notdog-duo`, `fa-chisel`, `fa-etch`, `fa-graphite`, `fa-jelly`, `fa-jelly-fill`, `fa-jelly-duo`, `fa-slab`, `fa-slab-press`, `fa-slab-press-duo`, `fa-slab-duo`, `fa-mosaic`, `fa-pixel`, `fa-vellum`, `fa-utility`, `fa-utility-duo`, `fa-utility-fill`],
        Dc = `classic`,
        Oc = `duotone`,
        kc = `sharp`,
        Ac = `sharp-duotone`,
        jc = `chisel`,
        Mc = `etch`,
        Nc = `graphite`,
        Pc = `jelly`,
        Fc = `jelly-duo`,
        Ic = `jelly-fill`,
        Lc = `mosaic`,
        Rc = `notdog`,
        zc = `notdog-duo`,
        Bc = `pixel`,
        Vc = `slab`,
        Hc = `slab-duo`,
        Uc = `slab-press`,
        Wc = `slab-press-duo`,
        Gc = `thumbprint`,
        Kc = `utility`,
        qc = `utility-duo`,
        Jc = `utility-fill`,
        Yc = `vellum`,
        Xc = `whiteboard`,
        Zc = `Classic`,
        Qc = `Duotone`,
        $c = `Sharp`,
        el = `Sharp Duotone`,
        tl = `Chisel`,
        nl = `Etch`,
        rl = `Graphite`,
        il = `Jelly`,
        al = `Jelly Duo`,
        ol = `Jelly Fill`,
        sl = `Mosaic`,
        cl = `Notdog`,
        ll = `Notdog Duo`,
        ul = `Pixel`,
        dl = `Slab`,
        fl = `Slab Duo`,
        pl = `Slab Press`,
        ml = `Slab Press Duo`,
        hl = `Thumbprint`,
        gl = `Utility`,
        _l = `Utility Duo`,
        vl = `Utility Fill`,
        yl = `Vellum`,
        bl = `Whiteboard`,
        xl = [Dc, Oc, kc, Ac, jc, Mc, Nc, Pc, Fc, Ic, Lc, Rc, zc, Bc, Vc, Hc, Uc, Wc, Gc, Kc, qc, Jc, Yc, Xc];
    xc = {}, Y(Y(Y(Y(Y(Y(Y(Y(Y(Y(xc, Dc, Zc), Oc, Qc), kc, $c), Ac, el), jc, tl), Mc, nl), Nc, rl), Pc, il), Fc, al), Ic, ol), Y(Y(Y(Y(Y(Y(Y(Y(Y(Y(xc, Lc, sl), Rc, cl), zc, ll), Bc, ul), Vc, dl), Hc, fl), Uc, pl), Wc, ml), Gc, hl), Kc, gl), Y(Y(Y(Y(xc, qc, _l), Jc, vl), Yc, yl), Xc, bl);
    var Sl = {
            classic: {
                900: `fas`,
                400: `far`,
                normal: `far`,
                300: `fal`,
                100: `fat`
            },
            duotone: {
                900: `fad`,
                400: `fadr`,
                300: `fadl`,
                100: `fadt`
            },
            sharp: {
                900: `fass`,
                400: `fasr`,
                300: `fasl`,
                100: `fast`
            },
            "sharp-duotone": {
                900: `fasds`,
                400: `fasdr`,
                300: `fasdl`,
                100: `fasdt`
            },
            slab: {
                400: `faslr`
            },
            "slab-press": {
                400: `faslpr`
            },
            "slab-duo": {
                400: `fasldr`
            },
            "slab-press-duo": {
                400: `faslpdr`
            },
            vellum: {
                900: `favs`
            },
            mosaic: {
                900: `fams`
            },
            pixel: {
                400: `fapr`
            },
            whiteboard: {
                600: `fawsb`
            },
            thumbprint: {
                300: `fatl`
            },
            notdog: {
                900: `fans`
            },
            "notdog-duo": {
                900: `fands`
            },
            etch: {
                900: `faes`
            },
            graphite: {
                100: `fagt`
            },
            chisel: {
                400: `facr`
            },
            jelly: {
                400: `fajr`
            },
            "jelly-fill": {
                400: `fajfr`
            },
            "jelly-duo": {
                400: `fajdr`
            },
            utility: {
                600: `fausb`
            },
            "utility-duo": {
                600: `faudsb`
            },
            "utility-fill": {
                600: `faufsb`
            }
        },
        Cl = {
            "Font Awesome 7 Free": {
                900: `fas`,
                400: `far`
            },
            "Font Awesome 7 Pro": {
                900: `fas`,
                400: `far`,
                normal: `far`,
                300: `fal`,
                100: `fat`
            },
            "Font Awesome 7 Brands": {
                400: `fab`,
                normal: `fab`
            },
            "Font Awesome 7 Duotone": {
                900: `fad`,
                400: `fadr`,
                normal: `fadr`,
                300: `fadl`,
                100: `fadt`
            },
            "Font Awesome 7 Sharp": {
                900: `fass`,
                400: `fasr`,
                normal: `fasr`,
                300: `fasl`,
                100: `fast`
            },
            "Font Awesome 7 Sharp Duotone": {
                900: `fasds`,
                400: `fasdr`,
                normal: `fasdr`,
                300: `fasdl`,
                100: `fasdt`
            },
            "Font Awesome 7 Jelly": {
                400: `fajr`,
                normal: `fajr`
            },
            "Font Awesome 7 Jelly Fill": {
                400: `fajfr`,
                normal: `fajfr`
            },
            "Font Awesome 7 Jelly Duo": {
                400: `fajdr`,
                normal: `fajdr`
            },
            "Font Awesome 7 Slab": {
                400: `faslr`,
                normal: `faslr`
            },
            "Font Awesome 7 Slab Press": {
                400: `faslpr`,
                normal: `faslpr`
            },
            "Font Awesome 7 Slab Duo": {
                400: `fasldr`,
                normal: `fasldr`
            },
            "Font Awesome 7 Slab Press Duo": {
                400: `faslpdr`,
                normal: `faslpdr`
            },
            "Font Awesome 7 Pixel": {
                400: `fapr`,
                normal: `fapr`
            },
            "Font Awesome 7 Mosaic": {
                900: `fams`,
                normal: `fams`
            },
            "Font Awesome 7 Vellum": {
                900: `favs`,
                normal: `favs`
            },
            "Font Awesome 7 Thumbprint": {
                300: `fatl`,
                normal: `fatl`
            },
            "Font Awesome 7 Notdog": {
                900: `fans`,
                normal: `fans`
            },
            "Font Awesome 7 Notdog Duo": {
                900: `fands`,
                normal: `fands`
            },
            "Font Awesome 7 Etch": {
                900: `faes`,
                normal: `faes`
            },
            "Font Awesome 7 Graphite": {
                100: `fagt`,
                normal: `fagt`
            },
            "Font Awesome 7 Chisel": {
                400: `facr`,
                normal: `facr`
            },
            "Font Awesome 7 Whiteboard": {
                600: `fawsb`,
                normal: `fawsb`
            },
            "Font Awesome 7 Utility": {
                600: `fausb`,
                normal: `fausb`
            },
            "Font Awesome 7 Utility Duo": {
                600: `faudsb`,
                normal: `faudsb`
            },
            "Font Awesome 7 Utility Fill": {
                600: `faufsb`,
                normal: `faufsb`
            }
        },
        wl = new Map([
            [`classic`, {
                defaultShortPrefixId: `fas`,
                defaultStyleId: `solid`,
                styleIds: [`solid`, `regular`, `light`, `thin`, `brands`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`duotone`, {
                defaultShortPrefixId: `fad`,
                defaultStyleId: `solid`,
                styleIds: [`solid`, `regular`, `light`, `thin`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`sharp`, {
                defaultShortPrefixId: `fass`,
                defaultStyleId: `solid`,
                styleIds: [`solid`, `regular`, `light`, `thin`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`sharp-duotone`, {
                defaultShortPrefixId: `fasds`,
                defaultStyleId: `solid`,
                styleIds: [`solid`, `regular`, `light`, `thin`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`chisel`, {
                defaultShortPrefixId: `facr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`etch`, {
                defaultShortPrefixId: `faes`,
                defaultStyleId: `solid`,
                styleIds: [`solid`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`graphite`, {
                defaultShortPrefixId: `fagt`,
                defaultStyleId: `thin`,
                styleIds: [`thin`],
                futureStyleIds: [],
                defaultFontWeight: 100
            }],
            [`jelly`, {
                defaultShortPrefixId: `fajr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`jelly-duo`, {
                defaultShortPrefixId: `fajdr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`jelly-fill`, {
                defaultShortPrefixId: `fajfr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`mosaic`, {
                defaultShortPrefixId: `fams`,
                defaultStyleId: `solid`,
                styleIds: [`solid`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`notdog`, {
                defaultShortPrefixId: `fans`,
                defaultStyleId: `solid`,
                styleIds: [`solid`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`notdog-duo`, {
                defaultShortPrefixId: `fands`,
                defaultStyleId: `solid`,
                styleIds: [`solid`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`pixel`, {
                defaultShortPrefixId: `fapr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`slab`, {
                defaultShortPrefixId: `faslr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`slab-duo`, {
                defaultShortPrefixId: `fasldr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`slab-press`, {
                defaultShortPrefixId: `faslpr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`slab-press-duo`, {
                defaultShortPrefixId: `faslpdr`,
                defaultStyleId: `regular`,
                styleIds: [`regular`],
                futureStyleIds: [],
                defaultFontWeight: 400
            }],
            [`thumbprint`, {
                defaultShortPrefixId: `fatl`,
                defaultStyleId: `light`,
                styleIds: [`light`],
                futureStyleIds: [],
                defaultFontWeight: 300
            }],
            [`utility`, {
                defaultShortPrefixId: `fausb`,
                defaultStyleId: `semibold`,
                styleIds: [`semibold`],
                futureStyleIds: [],
                defaultFontWeight: 600
            }],
            [`utility-duo`, {
                defaultShortPrefixId: `faudsb`,
                defaultStyleId: `semibold`,
                styleIds: [`semibold`],
                futureStyleIds: [],
                defaultFontWeight: 600
            }],
            [`utility-fill`, {
                defaultShortPrefixId: `faufsb`,
                defaultStyleId: `semibold`,
                styleIds: [`semibold`],
                futureStyleIds: [],
                defaultFontWeight: 600
            }],
            [`vellum`, {
                defaultShortPrefixId: `favs`,
                defaultStyleId: `solid`,
                styleIds: [`solid`],
                futureStyleIds: [],
                defaultFontWeight: 900
            }],
            [`whiteboard`, {
                defaultShortPrefixId: `fawsb`,
                defaultStyleId: `semibold`,
                styleIds: [`semibold`],
                futureStyleIds: [],
                defaultFontWeight: 600
            }]
        ]),
        Tl = {
            chisel: {
                regular: `facr`
            },
            classic: {
                brands: `fab`,
                light: `fal`,
                regular: `far`,
                solid: `fas`,
                thin: `fat`
            },
            duotone: {
                light: `fadl`,
                regular: `fadr`,
                solid: `fad`,
                thin: `fadt`
            },
            etch: {
                solid: `faes`
            },
            graphite: {
                thin: `fagt`
            },
            jelly: {
                regular: `fajr`
            },
            "jelly-duo": {
                regular: `fajdr`
            },
            "jelly-fill": {
                regular: `fajfr`
            },
            mosaic: {
                solid: `fams`
            },
            notdog: {
                solid: `fans`
            },
            "notdog-duo": {
                solid: `fands`
            },
            pixel: {
                regular: `fapr`
            },
            sharp: {
                light: `fasl`,
                regular: `fasr`,
                solid: `fass`,
                thin: `fast`
            },
            "sharp-duotone": {
                light: `fasdl`,
                regular: `fasdr`,
                solid: `fasds`,
                thin: `fasdt`
            },
            slab: {
                regular: `faslr`
            },
            "slab-duo": {
                regular: `fasldr`
            },
            "slab-press": {
                regular: `faslpr`
            },
            "slab-press-duo": {
                regular: `faslpdr`
            },
            thumbprint: {
                light: `fatl`
            },
            utility: {
                semibold: `fausb`
            },
            "utility-duo": {
                semibold: `faudsb`
            },
            "utility-fill": {
                semibold: `faufsb`
            },
            vellum: {
                solid: `favs`
            },
            whiteboard: {
                semibold: `fawsb`
            }
        },
        El = [`fak`, `fa-kit`, `fakd`, `fa-kit-duotone`],
        Dl = {
            kit: {
                fak: `kit`,
                "fa-kit": `kit`
            },
            "kit-duotone": {
                fakd: `kit-duotone`,
                "fa-kit-duotone": `kit-duotone`
            }
        },
        Ol = [`kit`];
    Y(Y({}, `kit`, `Kit`), `kit-duotone`, `Kit Duotone`);
    var kl = {
            kit: {
                "fa-kit": `fak`
            },
            "kit-duotone": {
                "fa-kit-duotone": `fakd`
            }
        },
        Al = {
            "Font Awesome Kit": {
                400: `fak`,
                normal: `fak`
            },
            "Font Awesome Kit Duotone": {
                400: `fakd`,
                normal: `fakd`
            }
        },
        jl = {
            kit: {
                fak: `fa-kit`
            },
            "kit-duotone": {
                fakd: `fa-kit-duotone`
            }
        },
        Ml = {
            kit: {
                kit: `fak`
            },
            "kit-duotone": {
                "kit-duotone": `fakd`
            }
        },
        Nl, Pl = {
            GROUP: `duotone-group`,
            SWAP_OPACITY: `swap-opacity`,
            PRIMARY: `primary`,
            SECONDARY: `secondary`
        },
        Fl = [`fa-classic`, `fa-duotone`, `fa-sharp`, `fa-sharp-duotone`, `fa-thumbprint`, `fa-whiteboard`, `fa-notdog`, `fa-notdog-duo`, `fa-chisel`, `fa-etch`, `fa-graphite`, `fa-jelly`, `fa-jelly-fill`, `fa-jelly-duo`, `fa-slab`, `fa-slab-press`, `fa-slab-press-duo`, `fa-slab-duo`, `fa-mosaic`, `fa-pixel`, `fa-vellum`, `fa-utility`, `fa-utility-duo`, `fa-utility-fill`];
    Nl = {}, Y(Y(Y(Y(Y(Y(Y(Y(Y(Y(Nl, `classic`, `Classic`), `duotone`, `Duotone`), `sharp`, `Sharp`), `sharp-duotone`, `Sharp Duotone`), `chisel`, `Chisel`), `etch`, `Etch`), `graphite`, `Graphite`), `jelly`, `Jelly`), `jelly-duo`, `Jelly Duo`), `jelly-fill`, `Jelly Fill`), Y(Y(Y(Y(Y(Y(Y(Y(Y(Y(Nl, `mosaic`, `Mosaic`), `notdog`, `Notdog`), `notdog-duo`, `Notdog Duo`), `pixel`, `Pixel`), `slab`, `Slab`), `slab-duo`, `Slab Duo`), `slab-press`, `Slab Press`), `slab-press-duo`, `Slab Press Duo`), `thumbprint`, `Thumbprint`), `utility`, `Utility`), Y(Y(Y(Y(Nl, `utility-duo`, `Utility Duo`), `utility-fill`, `Utility Fill`), `vellum`, `Vellum`), `whiteboard`, `Whiteboard`), Y(Y({}, `kit`, `Kit`), `kit-duotone`, `Kit Duotone`);
    var Il = {
            classic: {
                "fa-brands": `fab`,
                "fa-duotone": `fad`,
                "fa-light": `fal`,
                "fa-regular": `far`,
                "fa-solid": `fas`,
                "fa-thin": `fat`
            },
            duotone: {
                "fa-regular": `fadr`,
                "fa-light": `fadl`,
                "fa-thin": `fadt`
            },
            sharp: {
                "fa-solid": `fass`,
                "fa-regular": `fasr`,
                "fa-light": `fasl`,
                "fa-thin": `fast`
            },
            "sharp-duotone": {
                "fa-solid": `fasds`,
                "fa-regular": `fasdr`,
                "fa-light": `fasdl`,
                "fa-thin": `fasdt`
            },
            slab: {
                "fa-regular": `faslr`
            },
            "slab-press": {
                "fa-regular": `faslpr`
            },
            "slab-duo": {
                "fa-regular": `fasldr`
            },
            "slab-press-duo": {
                "fa-regular": `faslpdr`
            },
            pixel: {
                "fa-regular": `fapr`
            },
            mosaic: {
                "fa-solid": `fams`
            },
            vellum: {
                "fa-solid": `favs`
            },
            whiteboard: {
                "fa-semibold": `fawsb`
            },
            thumbprint: {
                "fa-light": `fatl`
            },
            notdog: {
                "fa-solid": `fans`
            },
            "notdog-duo": {
                "fa-solid": `fands`
            },
            etch: {
                "fa-solid": `faes`
            },
            graphite: {
                "fa-thin": `fagt`
            },
            jelly: {
                "fa-regular": `fajr`
            },
            "jelly-fill": {
                "fa-regular": `fajfr`
            },
            "jelly-duo": {
                "fa-regular": `fajdr`
            },
            chisel: {
                "fa-regular": `facr`
            },
            utility: {
                "fa-semibold": `fausb`
            },
            "utility-duo": {
                "fa-semibold": `faudsb`
            },
            "utility-fill": {
                "fa-semibold": `faufsb`
            }
        },
        Ll = {
            classic: [`fas`, `far`, `fal`, `fat`, `fad`],
            duotone: [`fadr`, `fadl`, `fadt`],
            sharp: [`fass`, `fasr`, `fasl`, `fast`],
            "sharp-duotone": [`fasds`, `fasdr`, `fasdl`, `fasdt`],
            slab: [`faslr`],
            "slab-press": [`faslpr`],
            "slab-duo": [`fasldr`],
            "slab-press-duo": [`faslpdr`],
            pixel: [`fapr`],
            mosaic: [`fams`],
            vellum: [`favs`],
            whiteboard: [`fawsb`],
            thumbprint: [`fatl`],
            notdog: [`fans`],
            "notdog-duo": [`fands`],
            etch: [`faes`],
            graphite: [`fagt`],
            jelly: [`fajr`],
            "jelly-fill": [`fajfr`],
            "jelly-duo": [`fajdr`],
            chisel: [`facr`],
            utility: [`fausb`],
            "utility-duo": [`faudsb`],
            "utility-fill": [`faufsb`]
        },
        Rl = {
            classic: {
                fab: `fa-brands`,
                fad: `fa-duotone`,
                fal: `fa-light`,
                far: `fa-regular`,
                fas: `fa-solid`,
                fat: `fa-thin`
            },
            duotone: {
                fadr: `fa-regular`,
                fadl: `fa-light`,
                fadt: `fa-thin`
            },
            sharp: {
                fass: `fa-solid`,
                fasr: `fa-regular`,
                fasl: `fa-light`,
                fast: `fa-thin`
            },
            "sharp-duotone": {
                fasds: `fa-solid`,
                fasdr: `fa-regular`,
                fasdl: `fa-light`,
                fasdt: `fa-thin`
            },
            slab: {
                faslr: `fa-regular`
            },
            "slab-press": {
                faslpr: `fa-regular`
            },
            "slab-duo": {
                fasldr: `fa-regular`
            },
            "slab-press-duo": {
                faslpdr: `fa-regular`
            },
            pixel: {
                fapr: `fa-regular`
            },
            mosaic: {
                fams: `fa-solid`
            },
            vellum: {
                favs: `fa-solid`
            },
            whiteboard: {
                fawsb: `fa-semibold`
            },
            thumbprint: {
                fatl: `fa-light`
            },
            notdog: {
                fans: `fa-solid`
            },
            "notdog-duo": {
                fands: `fa-solid`
            },
            etch: {
                faes: `fa-solid`
            },
            graphite: {
                fagt: `fa-thin`
            },
            jelly: {
                fajr: `fa-regular`
            },
            "jelly-fill": {
                fajfr: `fa-regular`
            },
            "jelly-duo": {
                fajdr: `fa-regular`
            },
            chisel: {
                facr: `fa-regular`
            },
            utility: {
                fausb: `fa-semibold`
            },
            "utility-duo": {
                faudsb: `fa-semibold`
            },
            "utility-fill": {
                faufsb: `fa-semibold`
            }
        },
        zl = `fa.fas.far.fal.fat.fad.fadr.fadl.fadt.fab.fass.fasr.fasl.fast.fasds.fasdr.fasdl.fasdt.faslr.faslpr.fasldr.faslpdr.fapr.fams.favs.fawsb.fatl.fans.fands.faes.fagt.fajr.fajfr.fajdr.facr.fausb.faudsb.faufsb`.split(`.`).concat(Fl, [`fa-solid`, `fa-regular`, `fa-light`, `fa-thin`, `fa-duotone`, `fa-brands`, `fa-semibold`]),
        Bl = [`solid`, `regular`, `light`, `thin`, `duotone`, `brands`, `semibold`],
        Vl = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        Hl = Vl.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
        Ul = [].concat(rc(Object.keys(Ll)), Bl, [`aw`, `fw`, `pull-left`, `pull-right`], [`2xs`, `xs`, `sm`, `lg`, `xl`, `2xl`, `beat`, `beat-fade`, `border`, `bounce`, `buzz`, `canvas-square`, `canvas-roomy`, `fade`, `flip-360`, `flip-both`, `flip-horizontal`, `flip-vertical`, `flip`, `float`, `inverse`, `jello`, `layers`, `layers-bottom-left`, `layers-bottom-right`, `layers-counter`, `layers-text`, `layers-top-left`, `layers-top-right`, `li`, `pull-end`, `pull-start`, `pulse`, `rotate-180`, `rotate-270`, `rotate-90`, `rotate-by`, `shake`, `spin-pulse`, `spin-reverse`, `spin`, `spin-snap`, `spin-snap-4`, `spin-snap-8`, `stack-1x`, `stack-2x`, `stack`, `swing`, `ul`, `wag`, `width-auto`, `width-fixed`, Pl.GROUP, Pl.SWAP_OPACITY, Pl.PRIMARY, Pl.SECONDARY], Vl.map(function(e) {
            return `${e}x`
        }), Hl.map(function(e) {
            return `w-${e}`
        })),
        Wl = {
            "Font Awesome 5 Free": {
                900: `fas`,
                400: `far`
            },
            "Font Awesome 5 Pro": {
                900: `fas`,
                400: `far`,
                normal: `far`,
                300: `fal`
            },
            "Font Awesome 5 Brands": {
                400: `fab`,
                normal: `fab`
            },
            "Font Awesome 5 Duotone": {
                900: `fad`
            }
        },
        Gl = `___FONT_AWESOME___`,
        Kl = 16,
        ql = `fa`,
        Jl = `svg-inline--fa`,
        Yl = `data-fa-i2svg`,
        Xl = `data-fa-pseudo-element`,
        Zl = `data-fa-pseudo-element-pending`,
        Ql = `data-prefix`,
        $l = `data-icon`,
        eu = `fontawesome-i2svg`,
        tu = `async`,
        nu = [`HTML`, `HEAD`, `STYLE`, `SCRIPT`],
        ru = [`::before`, `::after`, `:before`, `:after`],
        iu = function() {
            try {
                return !0
            } catch {
                return !1
            }
        }();

    function au(e) {
        return new Proxy(e, {
            get: function(e, t) {
                return t in e ? e[t] : e[Dc]
            }
        })
    }
    var ou = X({}, wc);
    ou[Dc] = X(X(X(X({}, {
        "fa-duotone": `duotone`
    }), wc[Dc]), Dl.kit), Dl[`kit-duotone`]);
    var su = au(ou),
        cu = X({}, Tl);
    cu[Dc] = X(X(X(X({}, {
        duotone: `fad`
    }), cu[Dc]), Ml.kit), Ml[`kit-duotone`]);
    var lu = au(cu),
        uu = X({}, Rl);
    uu[Dc] = X(X({}, uu[Dc]), jl.kit);
    var du = au(uu),
        fu = X({}, Il);
    fu[Dc] = X(X({}, fu[Dc]), kl.kit), au(fu);
    var pu = Sc,
        mu = `fa-layers-text`,
        hu = Cc;
    au(X({}, Sl));
    var gu = [`class`, `data-prefix`, `data-icon`, `data-fa-transform`, `data-fa-mask`],
        _u = Tc,
        vu = [].concat(rc(Ol), rc(Ul)),
        yu = hc.FontAwesomeConfig || {};

    function bu(e) {
        var t = gc.querySelector(`script[` + e + `]`);
        if (t) return t.getAttribute(e)
    }

    function xu(e) {
        return e === `` ? !0 : e === `false` ? !1 : e === `true` || e
    }
    gc && typeof gc.querySelector == `function` && [
        [`data-family-prefix`, `familyPrefix`],
        [`data-css-prefix`, `cssPrefix`],
        [`data-family-default`, `familyDefault`],
        [`data-style-default`, `styleDefault`],
        [`data-replacement-class`, `replacementClass`],
        [`data-auto-replace-svg`, `autoReplaceSvg`],
        [`data-auto-add-css`, `autoAddCss`],
        [`data-search-pseudo-elements`, `searchPseudoElements`],
        [`data-search-pseudo-elements-warnings`, `searchPseudoElementsWarnings`],
        [`data-search-pseudo-elements-full-scan`, `searchPseudoElementsFullScan`],
        [`data-observe-mutations`, `observeMutations`],
        [`data-mutate-approach`, `mutateApproach`],
        [`data-keep-original-source`, `keepOriginalSource`],
        [`data-measure-performance`, `measurePerformance`],
        [`data-show-missing-icons`, `showMissingIcons`]
    ].forEach(function(e) {
        var t = nc(e, 2),
            n = t[0],
            r = t[1],
            i = xu(bu(n));
        i != null && (yu[r] = i)
    });
    var Su = {
        styleDefault: `solid`,
        familyDefault: Dc,
        cssPrefix: ql,
        replacementClass: Jl,
        autoReplaceSvg: !0,
        autoAddCss: !0,
        searchPseudoElements: !1,
        searchPseudoElementsWarnings: !0,
        searchPseudoElementsFullScan: !1,
        observeMutations: !0,
        mutateApproach: `async`,
        keepOriginalSource: !0,
        measurePerformance: !1,
        showMissingIcons: !0
    };
    yu.familyPrefix && (yu.cssPrefix = yu.familyPrefix);
    var Cu = X(X({}, Su), yu);
    Cu.autoReplaceSvg || (Cu.observeMutations = !1);
    var Z = {};
    Object.keys(Su).forEach(function(e) {
        Object.defineProperty(Z, e, {
            enumerable: !0,
            set: function(t) {
                Cu[e] = t, wu.forEach(function(e) {
                    return e(Z)
                })
            },
            get: function() {
                return Cu[e]
            }
        })
    }), Object.defineProperty(Z, "familyPrefix", {
        enumerable: !0,
        set: function(e) {
            Cu.cssPrefix = e, wu.forEach(function(e) {
                return e(Z)
            })
        },
        get: function() {
            return Cu.cssPrefix
        }
    }), hc.FontAwesomeConfig = Z;
    var wu = [];

    function Tu(e) {
        return wu.push(e),
            function() {
                wu.splice(wu.indexOf(e), 1)
            }
    }
    var Eu = Kl,
        Du = {
            size: 16,
            x: 0,
            y: 0,
            rotate: 0,
            flipX: !1,
            flipY: !1
        };

    function Ou(e) {
        if (e && yc) {
            var t = gc.createElement(`style`);
            t.setAttribute(`type`, `text/css`), t.innerHTML = e;
            for (var n = gc.head.childNodes, r = null, i = n.length - 1; i > -1; i--) {
                var a = n[i],
                    o = (a.tagName || ``).toUpperCase();
                [`STYLE`, `LINK`].indexOf(o) > -1 && (r = a)
            }
            return gc.head.insertBefore(t, r), e
        }
    }
    var ku = `0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;

    function Au() {
        for (var e = 12, t = ``; e-- > 0;) t += ku[Math.random() * 62 | 0];
        return t
    }

    function ju(e) {
        for (var t = [], n = (e || []).length >>> 0; n--;) t[n] = e[n];
        return t
    }

    function Mu(e) {
        return e.classList ? ju(e.classList) : (e.getAttribute(`class`) || ``).split(` `).filter(function(e) {
            return e
        })
    }

    function Nu(e) {
        return `${e}`.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`).replace(/'/g, `&#39;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`)
    }

    function Pu(e) {
        return Object.keys(e || {}).reduce(function(t, n) {
            return t + `${n}="${Nu(e[n])}" `
        }, ``).trim()
    }

    function Fu(e) {
        return Object.keys(e || {}).reduce(function(t, n) {
            return t + `${n}: ${e[n].trim()};`
        }, ``)
    }

    function Iu(e) {
        return e.size !== Du.size || e.x !== Du.x || e.y !== Du.y || e.rotate !== Du.rotate || e.flipX || e.flipY
    }

    function Lu(e) {
        var t = e.transform,
            n = e.containerWidth,
            r = e.iconWidth;
        return {
            outer: {
                transform: `translate(${n/2} 256)`
            },
            inner: {
                transform: `${`translate(${t.x*32}, ${t.y*32}) `} ${`scale(${t.size/16*(t.flipX?-1:1)}, ${t.size/16*(t.flipY?-1:1)}) `} ${`rotate(${t.rotate} 0 0)`}`
            },
            path: {
                transform: `translate(${r/2*-1} -256)`
            }
        }
    }

    function Ru(e) {
        var t = e.transform,
            n = e.width,
            r = n === void 0 ? Kl : n,
            i = e.height,
            a = i === void 0 ? Kl : i,
            o = e.startCentered,
            s = o !== void 0 && o,
            c = ``;
        return c += s && bc ? `translate(${t.x/Eu-r/2}em, ${t.y/Eu-a/2}em) ` : s ? `translate(calc(-50% + ${t.x/Eu}em), calc(-50% + ${t.y/Eu}em)) ` : `translate(${t.x/Eu}em, ${t.y/Eu}em) `, c += `scale(${t.size/Eu*(t.flipX?-1:1)}, ${t.size/Eu*(t.flipY?-1:1)}) `, c += `rotate(${t.rotate}deg) `, c
    }
    var zu = `:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;

    function Bu() {
        var e = ql,
            t = Jl,
            n = Z.cssPrefix,
            r = Z.replacementClass,
            i = zu;
        if (n !== e || r !== t) {
            var a = RegExp(`\\.${e}\\-`, `g`),
                o = RegExp(`\\--${e}\\-`, `g`),
                s = RegExp(`\\.${t}`, `g`);
            i = i.replace(a, `.${n}-`).replace(o, `--${n}-`).replace(s, `.${r}`)
        }
        return i
    }
    var Vu = !1;

    function Hu() {
        Z.autoAddCss && !Vu && (Ou(Bu()), Vu = !0)
    }
    var Uu = {
            mixout: function() {
                return {
                    dom: {
                        css: Bu,
                        insertCss: Hu
                    }
                }
            },
            hooks: function() {
                return {
                    beforeDOMElementCreation: function() {
                        Hu()
                    },
                    beforeI2svg: function() {
                        Hu()
                    }
                }
            }
        },
        Wu = hc || {};
    Wu[Gl] || (Wu[Gl] = {}), Wu[Gl].styles || (Wu[Gl].styles = {}), Wu[Gl].hooks || (Wu[Gl].hooks = {}), Wu[Gl].shims || (Wu[Gl].shims = []);
    var Gu = Wu[Gl],
        Ku = [],
        qu = function() {
            gc.removeEventListener(`DOMContentLoaded`, qu), Ju = 1, Ku.map(function(e) {
                return e()
            })
        },
        Ju = !1;
    yc && (Ju = (gc.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(gc.readyState), Ju || gc.addEventListener(`DOMContentLoaded`, qu));

    function Yu(e) {
        yc && (Ju ? setTimeout(e, 0) : Ku.push(e))
    }

    function Xu(e) {
        var t = e.tag,
            n = e.attributes,
            r = n === void 0 ? {} : n,
            i = e.children,
            a = i === void 0 ? [] : i;
        return typeof e == `string` ? Nu(e) : `<${t} ${Pu(r)}>${a.map(Xu).join(``)}</${t}>`
    }

    function Zu(e, t, n) {
        if (e && e[t] && e[t][n]) return {
            prefix: t,
            iconName: n,
            icon: e[t][n]
        }
    }
    var Qu = function(e, t) {
            return function(n, r, i, a) {
                return e.call(t, n, r, i, a)
            }
        },
        $u = function(e, t, n, r) {
            var i = Object.keys(e),
                a = i.length,
                o = r === void 0 ? t : Qu(t, r),
                s, c, l;
            for (n === void 0 ? (s = 1, l = e[i[0]]) : (s = 0, l = n); s < a; s++) c = i[s], l = o(l, e[c], c, e);
            return l
        };

    function ed(e) {
        return rc(e).length === 1 ? e.codePointAt(0).toString(16) : null
    }

    function td(e) {
        return Object.keys(e).reduce(function(t, n) {
            var r = e[n];
            return r.icon ? t[r.iconName] = r.icon : t[n] = r, t
        }, {})
    }

    function nd(e, t) {
        var n = (arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}).skipHooks,
            r = n !== void 0 && n,
            i = td(t);
        typeof Gu.hooks.addPack == `function` && !r ? Gu.hooks.addPack(e, td(t)) : Gu.styles[e] = X(X({}, Gu.styles[e] || {}), i), e === `fas` && nd(`fa`, t)
    }
    var rd = Gu.styles,
        id = Gu.shims,
        ad = Object.keys(du),
        od = ad.reduce(function(e, t) {
            return e[t] = Object.keys(du[t]), e
        }, {}),
        sd = null,
        cd = {},
        ld = {},
        ud = {},
        dd = {},
        fd = {};

    function pd(e) {
        return ~vu.indexOf(e)
    }

    function md(e, t) {
        var n = t.split(`-`),
            r = n[0],
            i = n.slice(1).join(`-`);
        return r === e && i !== `` && !pd(i) ? i : null
    }
    var hd = function() {
        var e = function(e) {
            return $u(rd, function(t, n, r) {
                return t[r] = $u(n, e, {}), t
            }, {})
        };
        cd = e(function(e, t, n) {
            return t[3] && (e[t[3]] = n), t[2] && t[2].filter(function(e) {
                return typeof e == `number`
            }).forEach(function(t) {
                e[t.toString(16)] = n
            }), e
        }), ld = e(function(e, t, n) {
            return e[n] = n, t[2] && t[2].filter(function(e) {
                return typeof e == `string`
            }).forEach(function(t) {
                e[t] = n
            }), e
        }), fd = e(function(e, t, n) {
            var r = t[2];
            return e[n] = n, r.forEach(function(t) {
                e[t] = n
            }), e
        });
        var t = `far` in rd || Z.autoFetchSvg,
            n = $u(id, function(e, n) {
                var r = n[0],
                    i = n[1],
                    a = n[2];
                return i === `far` && !t && (i = `fas`), typeof r == `string` && (e.names[r] = {
                    prefix: i,
                    iconName: a
                }), typeof r == `number` && (e.unicodes[r.toString(16)] = {
                    prefix: i,
                    iconName: a
                }), e
            }, {
                names: {},
                unicodes: {}
            });
        ud = n.names, dd = n.unicodes, sd = wd(Z.styleDefault, {
            family: Z.familyDefault
        })
    };
    Tu(function(e) {
        sd = wd(e.styleDefault, {
            family: Z.familyDefault
        })
    }), hd();

    function gd(e, t) {
        return (cd[e] || {})[t]
    }

    function _d(e, t) {
        return (ld[e] || {})[t]
    }

    function vd(e, t) {
        return (fd[e] || {})[t]
    }

    function yd(e) {
        return ud[e] || {
            prefix: null,
            iconName: null
        }
    }

    function bd(e) {
        var t = dd[e],
            n = gd(`fas`, e);
        return t || (n ? {
            prefix: `fas`,
            iconName: n
        } : null) || {
            prefix: null,
            iconName: null
        }
    }

    function xd() {
        return sd
    }
    var Sd = function() {
        return {
            prefix: null,
            iconName: null,
            rest: []
        }
    };

    function Cd(e) {
        var t = Dc,
            n = ad.reduce(function(e, t) {
                return e[t] = `${Z.cssPrefix}-${t}`, e
            }, {});
        return xl.forEach(function(r) {
            (e.includes(n[r]) || e.some(function(e) {
                return od[r].includes(e)
            })) && (t = r)
        }), t
    }

    function wd(e) {
        var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).family,
            n = t === void 0 ? Dc : t,
            r = su[n][e];
        if (n === Oc && !e) return `fad`;
        var i = lu[n][e] || lu[n][r],
            a = e in Gu.styles ? e : null;
        return i || a || null
    }

    function Td(e) {
        var t = [],
            n = null;
        return e.forEach(function(e) {
            var r = md(Z.cssPrefix, e);
            r ? n = r : e && t.push(e)
        }), {
            iconName: n,
            rest: t
        }
    }

    function Ed(e) {
        return e.sort().filter(function(e, t, n) {
            return n.indexOf(e) === t
        })
    }
    var Dd = zl.concat(El);

    function Od(e) {
        var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).skipLookups,
            n = t !== void 0 && t,
            r = null,
            i = Ed(e.filter(function(e) {
                return Dd.includes(e)
            })),
            a = Ed(e.filter(function(e) {
                return !Dd.includes(e)
            })),
            o = nc(i.filter(function(e) {
                return r = e, !Ec.includes(e)
            }), 1)[0],
            s = o === void 0 ? null : o,
            c = Cd(i),
            l = X(X({}, Td(a)), {}, {
                prefix: wd(s, {
                    family: c
                })
            });
        return X(X(X({}, l), Md({
            values: e,
            family: c,
            styles: rd,
            config: Z,
            canonical: l,
            givenPrefix: r
        })), kd(n, r, l))
    }

    function kd(e, t, n) {
        var r = n.prefix,
            i = n.iconName;
        if (e || !r || !i) return {
            prefix: r,
            iconName: i
        };
        var a = t === `fa` ? yd(i) : {},
            o = vd(r, i);
        return i = a.iconName || o || i, r = a.prefix || r, r === `far` && !rd.far && rd.fas && !Z.autoFetchSvg && (r = `fas`), {
            prefix: r,
            iconName: i
        }
    }
    var Ad = xl.filter(function(e) {
            return e !== Dc || e !== Oc
        }),
        jd = Object.keys(Rl).filter(function(e) {
            return e !== Dc
        }).map(function(e) {
            return Object.keys(Rl[e])
        }).flat();

    function Md(e) {
        var t = e.values,
            n = e.family,
            r = e.canonical,
            i = e.givenPrefix,
            a = i === void 0 ? `` : i,
            o = e.styles,
            s = o === void 0 ? {} : o,
            c = e.config,
            l = c === void 0 ? {} : c,
            u = n === Oc,
            d = t.includes(`fa-duotone`) || t.includes(`fad`),
            f = l.familyDefault === `duotone`,
            p = r.prefix === `fad` || r.prefix === `fa-duotone`;
        return !u && (d || f || p) && (r.prefix = `fad`), (t.includes(`fa-brands`) || t.includes(`fab`)) && (r.prefix = `fab`), !r.prefix && Ad.includes(n) && (Object.keys(s).find(function(e) {
            return jd.includes(e)
        }) || l.autoFetchSvg) && (r.prefix = wl.get(n).defaultShortPrefixId, r.iconName = vd(r.prefix, r.iconName) || r.iconName), (r.prefix === `fa` || a === `fa`) && (r.prefix = xd() || `fas`), r
    }
    var Nd = function() {
            function e() {
                qs(this, e), this.definitions = {}
            }
            return Ys(e, [{
                key: `add`,
                value: function() {
                    for (var e = this, t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
                    var i = n.reduce(this._pullDefinitions, {});
                    Object.keys(i).forEach(function(t) {
                        e.definitions[t] = X(X({}, e.definitions[t] || {}), i[t]), nd(t, i[t]);
                        var n = du[Dc][t];
                        n && nd(n, i[t]), hd()
                    })
                }
            }, {
                key: `reset`,
                value: function() {
                    this.definitions = {}
                }
            }, {
                key: `_pullDefinitions`,
                value: function(e, t) {
                    var n = t.prefix && t.iconName && t.icon ? {
                        0: t
                    } : t;
                    return Object.keys(n).map(function(t) {
                        var r = n[t],
                            i = r.prefix,
                            a = r.iconName,
                            o = r.icon,
                            s = o[2];
                        e[i] || (e[i] = {}), s.length > 0 && s.forEach(function(t) {
                            typeof t == `string` && (e[i][t] = o)
                        }), e[i][a] = o
                    }), e
                }
            }])
        }(),
        Pd = [],
        Fd = {},
        Id = {},
        Ld = Object.keys(Id);

    function Rd(e, t) {
        var n = t.mixoutsTo;
        return Pd = e, Fd = {}, Object.keys(Id).forEach(function(e) {
            Ld.indexOf(e) === -1 && delete Id[e]
        }), Pd.forEach(function(e) {
            var t = e.mixout ? e.mixout() : {};
            if (Object.keys(t).forEach(function(e) {
                    typeof t[e] == `function` && (n[e] = t[e]), oc(t[e]) === `object` && Object.keys(t[e]).forEach(function(r) {
                        n[e] || (n[e] = {}), n[e][r] = t[e][r]
                    })
                }), e.hooks) {
                var r = e.hooks();
                Object.keys(r).forEach(function(e) {
                    Fd[e] || (Fd[e] = []), Fd[e].push(r[e])
                })
            }
            e.provides && e.provides(Id)
        }), n
    }

    function zd(e, t) {
        for (var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2; i < n; i++) r[i - 2] = arguments[i];
        return (Fd[e] || []).forEach(function(e) {
            t = e.apply(null, [t].concat(r))
        }), t
    }

    function Bd(e) {
        for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
        (Fd[e] || []).forEach(function(e) {
            e.apply(null, n)
        })
    }

    function Vd() {
        var e = arguments[0],
            t = Array.prototype.slice.call(arguments, 1);
        return Id[e] ? Id[e].apply(null, t) : void 0
    }

    function Hd(e) {
        e.prefix === `fa` && (e.prefix = `fas`);
        var t = e.iconName,
            n = e.prefix || xd();
        if (t) return t = vd(n, t) || t, Zu(Ud.definitions, n, t) || Zu(Gu.styles, n, t)
    }
    var Ud = new Nd,
        Wd = {
            noAuto: function() {
                Z.autoReplaceSvg = !1, Z.observeMutations = !1, Bd(`noAuto`)
            },
            config: Z,
            dom: {
                i2svg: function() {
                    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
                    return yc ? (Bd(`beforeI2svg`, e), Vd(`pseudoElements2svg`, e), Vd(`i2svg`, e)) : Promise.reject(Error(`Operation requires a DOM of some kind.`))
                },
                watch: function() {
                    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
                        t = e.autoReplaceSvgRoot;
                    Z.autoReplaceSvg === !1 && (Z.autoReplaceSvg = !0), Z.observeMutations = !0, Yu(function() {
                        Gd({
                            autoReplaceSvgRoot: t
                        }), Bd(`watch`, e)
                    })
                }
            },
            parse: {
                icon: function(e) {
                    if (e === null) return null;
                    if (oc(e) === `object` && e.prefix && e.iconName) return {
                        prefix: e.prefix,
                        iconName: vd(e.prefix, e.iconName) || e.iconName
                    };
                    if (Array.isArray(e) && e.length === 2) {
                        var t = e[1].indexOf(`fa-`) === 0 ? e[1].slice(3) : e[1],
                            n = wd(e[0]);
                        return {
                            prefix: n,
                            iconName: vd(n, t) || t
                        }
                    }
                    if (typeof e == `string` && (e.indexOf(`${Z.cssPrefix}-`) > -1 || e.match(pu))) {
                        var r = Od(e.split(` `), {
                            skipLookups: !0
                        });
                        return {
                            prefix: r.prefix || xd(),
                            iconName: vd(r.prefix, r.iconName) || r.iconName
                        }
                    }
                    if (typeof e == `string`) {
                        var i = xd();
                        return {
                            prefix: i,
                            iconName: vd(i, e) || e
                        }
                    }
                }
            },
            library: Ud,
            findIconDefinition: Hd,
            toHtml: Xu
        },
        Gd = function() {
            var e = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}).autoReplaceSvgRoot,
                t = e === void 0 ? gc : e;
            (Object.keys(Gu.styles).length > 0 || Z.autoFetchSvg) && yc && Z.autoReplaceSvg && Wd.dom.i2svg({
                node: t
            })
        };

    function Kd(e, t) {
        return Object.defineProperty(e, "abstract", {
            get: t
        }), Object.defineProperty(e, "html", {
            get: function() {
                return e.abstract.map(function(e) {
                    return Xu(e)
                })
            }
        }), Object.defineProperty(e, "node", {
            get: function() {
                if (yc) {
                    var t = gc.createElement(`div`);
                    return t.innerHTML = e.html, t.children
                }
            }
        }), e
    }

    function qd(e) {
        var t = e.children,
            n = e.main,
            r = e.mask,
            i = e.attributes,
            a = e.styles,
            o = e.transform;
        if (Iu(o) && n.found && !r.found) {
            var s = {
                x: n.width / n.height / 2,
                y: .5
            };
            i.style = Fu(X(X({}, a), {}, {
                "transform-origin": `${s.x+o.x/16}em ${s.y+o.y/16}em`
            }))
        }
        return [{
            tag: `svg`,
            attributes: i,
            children: t
        }]
    }

    function Jd(e) {
        var t = e.prefix,
            n = e.iconName,
            r = e.children,
            i = e.attributes,
            a = e.symbol,
            o = a === !0 ? `${t}-${Z.cssPrefix}-${n}` : a;
        return [{
            tag: `svg`,
            attributes: {
                style: `display: none;`
            },
            children: [{
                tag: `symbol`,
                attributes: X(X({}, i), {}, {
                    id: o
                }),
                children: r
            }]
        }]
    }

    function Yd(e) {
        return [`aria-label`, `aria-labelledby`, `title`, `role`].some(function(t) {
            return t in e
        })
    }

    function Xd(e) {
        var t = e.icons,
            n = t.main,
            r = t.mask,
            i = e.prefix,
            a = e.iconName,
            o = e.transform,
            s = e.symbol,
            c = e.maskId,
            l = e.extra,
            u = e.watchable,
            d = u !== void 0 && u,
            f = r.found ? r : n,
            p = f.width,
            m = f.height,
            h = [Z.replacementClass, a ? `${Z.cssPrefix}-${a}` : ``].filter(function(e) {
                return l.classes.indexOf(e) === -1
            }).filter(function(e) {
                return e !== `` || !!e
            }).concat(l.classes).join(` `),
            g = {
                children: [],
                attributes: X(X({}, l.attributes), {}, {
                    "data-prefix": i,
                    "data-icon": a,
                    class: h,
                    role: l.attributes.role || `img`,
                    viewBox: `0 0 ${p} ${m}`
                })
            };
        !Yd(l.attributes) && !l.attributes[`aria-hidden`] && (g.attributes[`aria-hidden`] = `true`), d && (g.attributes[Yl] = ``);
        var _ = X(X({}, g), {}, {
                prefix: i,
                iconName: a,
                main: n,
                mask: r,
                maskId: c,
                transform: o,
                symbol: s,
                styles: X({}, l.styles)
            }),
            v = r.found && n.found ? Vd(`generateAbstractMask`, _) || {
                children: [],
                attributes: {}
            } : Vd(`generateAbstractIcon`, _) || {
                children: [],
                attributes: {}
            },
            y = v.children,
            b = v.attributes;
        return _.children = y, _.attributes = b, s ? Jd(_) : qd(_)
    }

    function Zd(e) {
        var t = e.content,
            n = e.width,
            r = e.height,
            i = e.transform,
            a = e.extra,
            o = e.watchable,
            s = o !== void 0 && o,
            c = X(X({}, a.attributes), {}, {
                class: a.classes.join(` `)
            });
        s && (c[Yl] = ``);
        var l = X({}, a.styles);
        Iu(i) && (l.transform = Ru({
            transform: i,
            startCentered: !0,
            width: n,
            height: r
        }), l[`-webkit-transform`] = l.transform);
        var u = Fu(l);
        u.length > 0 && (c.style = u);
        var d = [];
        return d.push({
            tag: `span`,
            attributes: c,
            children: [t]
        }), d
    }

    function Qd(e) {
        var t = e.content,
            n = e.extra,
            r = X(X({}, n.attributes), {}, {
                class: n.classes.join(` `)
            }),
            i = Fu(n.styles);
        i.length > 0 && (r.style = i);
        var a = [];
        return a.push({
            tag: `span`,
            attributes: r,
            children: [t]
        }), a
    }
    var $d = Gu.styles;

    function ef(e) {
        var t = e[0],
            n = e[1],
            r = nc(e.slice(4), 1)[0],
            i = null;
        return i = Array.isArray(r) ? {
            tag: `g`,
            attributes: {
                class: `${Z.cssPrefix}-${_u.GROUP}`
            },
            children: [{
                tag: `path`,
                attributes: {
                    class: `${Z.cssPrefix}-${_u.SECONDARY}`,
                    fill: `currentColor`,
                    d: r[0]
                }
            }, {
                tag: `path`,
                attributes: {
                    class: `${Z.cssPrefix}-${_u.PRIMARY}`,
                    fill: `currentColor`,
                    d: r[1]
                }
            }]
        } : {
            tag: `path`,
            attributes: {
                fill: `currentColor`,
                d: r
            }
        }, {
            found: !0,
            width: t,
            height: n,
            icon: i
        }
    }
    var tf = {
        found: !1,
        width: 512,
        height: 512
    };

    function nf(e, t) {
        !iu && !Z.showMissingIcons && e && console.error(`Icon with name "${e}" and prefix "${t}" is missing.`)
    }

    function rf(e, t) {
        var n = t;
        return t === `fa` && Z.styleDefault !== null && (t = xd()), new Promise(function(r, i) {
            if (n === `fa`) {
                var a = yd(e) || {};
                e = a.iconName || e, t = a.prefix || t
            }
            if (e && t && $d[t] && $d[t][e]) {
                var o = $d[t][e];
                return r(ef(o))
            }
            nf(e, t), r(X(X({}, tf), {}, {
                icon: Z.showMissingIcons && e && Vd(`missingIconAbstract`) || {}
            }))
        })
    }
    var af = function() {},
        of = Z.measurePerformance && vc && vc.mark && vc.measure ? vc : {
            mark: af,
            measure: af
        },
        sf = `FA "7.3.1"`,
        cf = function(e) {
            return of.mark(`${sf} ${e} begins`),
                function() {
                    return lf(e)
                }
        },
        lf = function(e) {
            of.mark(`${sf} ${e} ends`), of.measure(`${sf} ${e}`, `${sf} ${e} begins`, `${sf} ${e} ends`)
        },
        uf = {
            begin: cf,
            end: lf
        },
        df = function() {};

    function ff(e) {
        return typeof(e.getAttribute ? e.getAttribute(Yl) : null) == `string`
    }

    function pf(e) {
        var t = e.getAttribute ? e.getAttribute(Ql) : null,
            n = e.getAttribute ? e.getAttribute($l) : null;
        return t && n
    }

    function mf(e) {
        return e && e.classList && e.classList.contains && e.classList.contains(Z.replacementClass)
    }

    function hf() {
        return Z.autoReplaceSvg === !0 ? bf.replace : bf[Z.autoReplaceSvg] || bf.replace
    }

    function gf(e) {
        return gc.createElementNS(`http://www.w3.org/2000/svg`, e)
    }

    function _f(e) {
        return gc.createElement(e)
    }

    function vf(e) {
        var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).ceFn,
            n = t === void 0 ? e.tag === `svg` ? gf : _f : t;
        if (typeof e == `string`) return gc.createTextNode(e);
        var r = n(e.tag);
        return Object.keys(e.attributes || []).forEach(function(t) {
            r.setAttribute(t, e.attributes[t])
        }), (e.children || []).forEach(function(e) {
            r.appendChild(vf(e, {
                ceFn: n
            }))
        }), r
    }

    function yf(e) {
        var t = ` ${e.outerHTML} `;
        return t = `${t}Font Awesome fontawesome.com `, t
    }
    var bf = {
        replace: function(e) {
            var t = e[0];
            if (t.parentNode) {
                if (e[1].forEach(function(e) {
                        t.parentNode.insertBefore(vf(e), t)
                    }), t.getAttribute(Yl) === null && Z.keepOriginalSource) {
                    var n = gc.createComment(yf(t));
                    t.parentNode.replaceChild(n, t)
                } else t.remove()
            }
        },
        nest: function(e) {
            var t = e[0],
                n = e[1];
            if (~Mu(t).indexOf(Z.replacementClass)) return bf.replace(e);
            var r = RegExp(`${Z.cssPrefix}-.*`);
            if (delete n[0].attributes.id, n[0].attributes.class) {
                var i = n[0].attributes.class.split(` `).reduce(function(e, t) {
                    return t === Z.replacementClass || t.match(r) ? e.toSvg.push(t) : e.toNode.push(t), e
                }, {
                    toNode: [],
                    toSvg: []
                });
                n[0].attributes.class = i.toSvg.join(` `), i.toNode.length === 0 ? t.removeAttribute(`class`) : t.setAttribute(`class`, i.toNode.join(` `))
            }
            var a = n.map(function(e) {
                return Xu(e)
            }).join(`
`);
            t.setAttribute(Yl, ``), t.innerHTML = a
        }
    };

    function xf(e) {
        e()
    }

    function Sf(e, t) {
        var n = typeof t == `function` ? t : df;
        if (e.length === 0) n();
        else {
            var r = xf;
            Z.mutateApproach === tu && (r = hc.requestAnimationFrame || xf), r(function() {
                var t = hf(),
                    r = uf.begin(`mutate`);
                e.map(t), r(), n()
            })
        }
    }
    var Cf = !1;

    function wf() {
        Cf = !0
    }

    function Tf() {
        Cf = !1
    }
    var Ef = null;

    function Df(e) {
        if (_c && Z.observeMutations) {
            var t = e.treeCallback,
                n = t === void 0 ? df : t,
                r = e.nodeCallback,
                i = r === void 0 ? df : r,
                a = e.pseudoElementsCallback,
                o = a === void 0 ? df : a,
                s = e.observeMutationsRoot,
                c = s === void 0 ? gc : s;
            Ef = new _c(function(e) {
                if (!Cf) {
                    var t = xd();
                    ju(e).forEach(function(e) {
                        if (e.type === `childList` && e.addedNodes.length > 0 && !ff(e.addedNodes[0]) && (Z.searchPseudoElements && o(e.target), n(e.target)), e.type === `attributes` && e.target.parentNode && Z.searchPseudoElements && o([e.target], !0), e.type === `attributes` && ff(e.target) && ~gu.indexOf(e.attributeName)) {
                            if (e.attributeName === `class` && pf(e.target)) {
                                var r = Od(Mu(e.target)),
                                    a = r.prefix,
                                    s = r.iconName;
                                e.target.setAttribute(Ql, a || t), s && e.target.setAttribute($l, s)
                            } else mf(e.target) && i(e.target)
                        }
                    })
                }
            }), yc && Ef.observe(c, {
                childList: !0,
                attributes: !0,
                characterData: !0,
                subtree: !0
            })
        }
    }

    function Of() {
        Ef && Ef.disconnect()
    }

    function kf(e) {
        var t = e.getAttribute(`style`),
            n = [];
        return t && (n = t.split(`;`).reduce(function(e, t) {
            var n = t.split(`:`),
                r = n[0],
                i = n.slice(1);
            return r && i.length > 0 && (e[r] = i.join(`:`).trim()), e
        }, {})), n
    }

    function Af(e) {
        var t = e.getAttribute(`data-prefix`),
            n = e.getAttribute(`data-icon`),
            r = e.innerText === void 0 ? `` : e.innerText.trim(),
            i = Od(Mu(e));
        return i.prefix ||= xd(), t && n && (i.prefix = t, i.iconName = n), i.iconName && i.prefix || (i.prefix && r.length > 0 && (i.iconName = _d(i.prefix, e.innerText) || gd(i.prefix, ed(e.innerText))), !i.iconName && Z.autoFetchSvg && e.firstChild && e.firstChild.nodeType === Node.TEXT_NODE && (i.iconName = e.firstChild.data)), i
    }

    function jf(e) {
        return ju(e.attributes).reduce(function(e, t) {
            return e.name !== `class` && e.name !== `style` && (e[t.name] = t.value), e
        }, {})
    }

    function Mf() {
        return {
            iconName: null,
            prefix: null,
            transform: Du,
            symbol: !1,
            mask: {
                iconName: null,
                prefix: null,
                rest: []
            },
            maskId: null,
            extra: {
                classes: [],
                styles: {},
                attributes: {}
            }
        }
    }

    function Nf(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
                styleParser: !0
            },
            n = Af(e),
            r = n.iconName,
            i = n.prefix,
            a = n.rest,
            o = jf(e),
            s = zd(`parseNodeAttributes`, {}, e);
        return X({
            iconName: r,
            prefix: i,
            transform: Du,
            mask: {
                iconName: null,
                prefix: null,
                rest: []
            },
            maskId: null,
            symbol: !1,
            extra: {
                classes: a,
                styles: t.styleParser ? kf(e) : [],
                attributes: o
            }
        }, s)
    }
    var Pf = Gu.styles;

    function Ff(e) {
        var t = Z.autoReplaceSvg === `nest` ? Nf(e, {
            styleParser: !1
        }) : Nf(e);
        return ~t.extra.classes.indexOf(mu) ? Vd(`generateLayersText`, e, t) : Vd(`generateSvgReplacementMutation`, e, t)
    }

    function If() {
        return [].concat(rc(El), rc(zl))
    }

    function Lf(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
        if (!yc) return Promise.resolve();
        var n = gc.documentElement.classList,
            r = function(e) {
                return n.add(`${eu}-${e}`)
            },
            i = function(e) {
                return n.remove(`${eu}-${e}`)
            },
            a = Z.autoFetchSvg ? If() : Ec.concat(Object.keys(Pf));
        a.includes(`fa`) || a.push(`fa`);
        var o = [`.${mu}:not([${Yl}])`].concat(a.map(function(e) {
            return `.${e}:not([${Yl}])`
        })).join(`, `);
        if (o.length === 0) return Promise.resolve();
        var s = [];
        try {
            s = ju(e.querySelectorAll(o))
        } catch {}
        if (s.length > 0) r(`pending`), i(`complete`);
        else return Promise.resolve();
        var c = uf.begin(`onTree`),
            l = s.reduce(function(e, t) {
                try {
                    var n = Ff(t);
                    n && e.push(n)
                } catch (e) {
                    iu || e.name === `MissingIcon` && console.error(e)
                }
                return e
            }, []);
        return new Promise(function(e, n) {
            Promise.all(l).then(function(n) {
                Sf(n, function() {
                    r(`active`), r(`complete`), i(`pending`), typeof t == `function` && t(), c(), e()
                })
            }).catch(function(e) {
                c(), n(e)
            })
        })
    }

    function Rf(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
        Ff(e).then(function(e) {
            e && Sf([e], t)
        })
    }

    function zf(e) {
        return function(t) {
            var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                r = (t || {}).icon ? t : Hd(t || {}),
                i = n.mask;
            return i &&= (i || {}).icon ? i : Hd(i || {}), e(r, X(X({}, n), {}, {
                mask: i
            }))
        }
    }
    var Bf = function(e) {
            var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                n = t.transform,
                r = n === void 0 ? Du : n,
                i = t.symbol,
                a = i !== void 0 && i,
                o = t.mask,
                s = o === void 0 ? null : o,
                c = t.maskId,
                l = c === void 0 ? null : c,
                u = t.classes,
                d = u === void 0 ? [] : u,
                f = t.attributes,
                p = f === void 0 ? {} : f,
                m = t.styles,
                h = m === void 0 ? {} : m;
            if (e) {
                var g = e.prefix,
                    _ = e.iconName,
                    v = e.icon;
                return Kd(X({
                    type: `icon`
                }, e), function() {
                    return Bd(`beforeDOMElementCreation`, {
                        iconDefinition: e,
                        params: t
                    }), Xd({
                        icons: {
                            main: ef(v),
                            mask: s ? ef(s.icon) : {
                                found: !1,
                                width: null,
                                height: null,
                                icon: {}
                            }
                        },
                        prefix: g,
                        iconName: _,
                        transform: X(X({}, Du), r),
                        symbol: a,
                        maskId: l,
                        extra: {
                            attributes: p,
                            styles: h,
                            classes: d
                        }
                    })
                })
            }
        },
        Vf = {
            mixout: function() {
                return {
                    icon: zf(Bf)
                }
            },
            hooks: function() {
                return {
                    mutationObserverCallbacks: function(e) {
                        return e.treeCallback = Lf, e.nodeCallback = Rf, e
                    }
                }
            },
            provides: function(e) {
                e.i2svg = function(e) {
                    var t = e.node,
                        n = t === void 0 ? gc : t,
                        r = e.callback;
                    return Lf(n, r === void 0 ? function() {} : r)
                }, e.generateSvgReplacementMutation = function(e, t) {
                    var n = t.iconName,
                        r = t.prefix,
                        i = t.transform,
                        a = t.symbol,
                        o = t.mask,
                        s = t.maskId,
                        c = t.extra;
                    return new Promise(function(t, l) {
                        Promise.all([rf(n, r), o.iconName ? rf(o.iconName, o.prefix) : Promise.resolve({
                            found: !1,
                            width: 512,
                            height: 512,
                            icon: {}
                        })]).then(function(o) {
                            var l = nc(o, 2),
                                u = l[0],
                                d = l[1];
                            t([e, Xd({
                                icons: {
                                    main: u,
                                    mask: d
                                },
                                prefix: r,
                                iconName: n,
                                transform: i,
                                symbol: a,
                                maskId: s,
                                extra: c,
                                watchable: !0
                            })])
                        }).catch(l)
                    })
                }, e.generateAbstractIcon = function(e) {
                    var t = e.children,
                        n = e.attributes,
                        r = e.main,
                        i = e.transform,
                        a = e.styles,
                        o = Fu(a);
                    o.length > 0 && (n.style = o);
                    var s;
                    return Iu(i) && (s = Vd(`generateAbstractTransformGrouping`, {
                        main: r,
                        transform: i,
                        containerWidth: r.width,
                        iconWidth: r.width
                    })), t.push(s || r.icon), {
                        children: t,
                        attributes: n
                    }
                }
            }
        },
        Hf = {
            mixout: function() {
                return {
                    layer: function(e) {
                        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                            n = t.classes,
                            r = n === void 0 ? [] : n;
                        return Kd({
                            type: `layer`
                        }, function() {
                            Bd(`beforeDOMElementCreation`, {
                                assembler: e,
                                params: t
                            });
                            var n = [];
                            return e(function(e) {
                                Array.isArray(e) ? e.map(function(e) {
                                    n = n.concat(e.abstract)
                                }) : n = n.concat(e.abstract)
                            }), [{
                                tag: `span`,
                                attributes: {
                                    class: [`${Z.cssPrefix}-layers`].concat(rc(r)).join(` `)
                                },
                                children: n
                            }]
                        })
                    }
                }
            }
        },
        Uf = {
            mixout: function() {
                return {
                    counter: function(e) {
                        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                            n = t.title,
                            r = n === void 0 ? null : n,
                            i = t.classes,
                            a = i === void 0 ? [] : i,
                            o = t.attributes,
                            s = o === void 0 ? {} : o,
                            c = t.styles,
                            l = c === void 0 ? {} : c;
                        return Kd({
                            type: `counter`,
                            content: e
                        }, function() {
                            return Bd(`beforeDOMElementCreation`, {
                                content: e,
                                params: t
                            }), Qd({
                                content: e.toString(),
                                title: r,
                                extra: {
                                    attributes: s,
                                    styles: l,
                                    classes: [`${Z.cssPrefix}-layers-counter`].concat(rc(a))
                                }
                            })
                        })
                    }
                }
            }
        },
        Wf = {
            mixout: function() {
                return {
                    text: function(e) {
                        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                            n = t.transform,
                            r = n === void 0 ? Du : n,
                            i = t.classes,
                            a = i === void 0 ? [] : i,
                            o = t.attributes,
                            s = o === void 0 ? {} : o,
                            c = t.styles,
                            l = c === void 0 ? {} : c;
                        return Kd({
                            type: `text`,
                            content: e
                        }, function() {
                            return Bd(`beforeDOMElementCreation`, {
                                content: e,
                                params: t
                            }), Zd({
                                content: e,
                                transform: X(X({}, Du), r),
                                extra: {
                                    attributes: s,
                                    styles: l,
                                    classes: [`${Z.cssPrefix}-layers-text`].concat(rc(a))
                                }
                            })
                        })
                    }
                }
            },
            provides: function(e) {
                e.generateLayersText = function(e, t) {
                    var n = t.transform,
                        r = t.extra,
                        i = null,
                        a = null;
                    if (bc) {
                        var o = parseInt(getComputedStyle(e).fontSize, 10),
                            s = e.getBoundingClientRect();
                        i = s.width / o, a = s.height / o
                    }
                    return Promise.resolve([e, Zd({
                        content: e.innerHTML,
                        width: i,
                        height: a,
                        transform: n,
                        extra: r,
                        watchable: !0
                    })])
                }
            }
        },
        Gf = RegExp(`"`, `ug`),
        Kf = [1105920, 1112319],
        qf = X(X(X(X({}, {
            FontAwesome: {
                normal: `fas`,
                400: `fas`
            }
        }), Cl), Wl), Al),
        Jf = Object.keys(qf).reduce(function(e, t) {
            return e[t.toLowerCase()] = qf[t], e
        }, {}),
        Yf = Object.keys(Jf).reduce(function(e, t) {
            var n = Jf[t];
            return e[t] = n[900] || rc(Object.entries(n))[0][1], e
        }, {});

    function Xf(e) {
        return ed(rc(e.replace(Gf, ``))[0] || ``)
    }

    function Zf(e) {
        var t = e.getPropertyValue(`font-feature-settings`).includes(`ss01`),
            n = e.getPropertyValue(`content`).replace(Gf, ``),
            r = n.codePointAt(0),
            i = r >= Kf[0] && r <= Kf[1],
            a = n.length === 2 && n[0] === n[1];
        return i || a || t
    }

    function Qf(e, t) {
        var n = e.replace(/^['"]|['"]$/g, ``).toLowerCase(),
            r = parseInt(t),
            i = isNaN(r) ? `normal` : r;
        return (Jf[n] || {})[i] || Yf[n]
    }

    function $f(e, t) {
        var n = `${Zl}${t.replace(`:`,`-`)}`;
        return new Promise(function(r, i) {
            if (e.getAttribute(n) !== null) return r();
            var a = ju(e.children).filter(function(e) {
                    return e.getAttribute(Xl) === t
                })[0],
                o = hc.getComputedStyle(e, t),
                s = o.getPropertyValue(`font-family`),
                c = s.match(hu),
                l = o.getPropertyValue(`font-weight`),
                u = o.getPropertyValue(`content`);
            if (a && !c) return e.removeChild(a), r();
            if (c && u !== `none` && u !== ``) {
                var d = o.getPropertyValue(`content`),
                    f = Qf(s, l),
                    p = Xf(d),
                    m = c[0].startsWith(`FontAwesome`),
                    h = Zf(o),
                    g = gd(f, p),
                    _ = g;
                if (m) {
                    var v = bd(p);
                    v.iconName && v.prefix && (g = v.iconName, f = v.prefix)
                }
                if (g && !h && (!a || a.getAttribute(Ql) !== f || a.getAttribute($l) !== _)) {
                    e.setAttribute(n, _), a && e.removeChild(a);
                    var y = Mf(),
                        b = y.extra;
                    b.attributes[Xl] = t, rf(g, f).then(function(i) {
                        var a = Xd(X(X({}, y), {}, {
                                icons: {
                                    main: i,
                                    mask: Sd()
                                },
                                prefix: f,
                                iconName: _,
                                extra: b,
                                watchable: !0
                            })),
                            o = gc.createElementNS(`http://www.w3.org/2000/svg`, `svg`);
                        t === `::before` ? e.insertBefore(o, e.firstChild) : e.appendChild(o), o.outerHTML = a.map(function(e) {
                            return Xu(e)
                        }).join(`
`), e.removeAttribute(n), r()
                    }).catch(i)
                } else r()
            } else r()
        })
    }

    function ep(e) {
        return Promise.all([$f(e, `::before`), $f(e, `::after`)])
    }

    function tp(e) {
        return e.parentNode !== document.head && !~nu.indexOf(e.tagName.toUpperCase()) && !e.getAttribute(Xl) && (!e.parentNode || e.parentNode.tagName !== `svg`)
    }
    var np = function(e) {
            return !!e && ru.some(function(t) {
                return e.includes(t)
            })
        },
        rp = function(e) {
            if (!e) return [];
            var t = new Set,
                n = e.split(/,(?![^()]*\))/).map(function(e) {
                    return e.trim()
                });
            n = n.flatMap(function(e) {
                return e.includes(`(`) ? e : e.split(`,`).map(function(e) {
                    return e.trim()
                })
            });
            var r = Xs(n),
                i;
            try {
                for (r.s(); !(i = r.n()).done;) {
                    var a = i.value;
                    if (np(a)) {
                        var o = ru.reduce(function(e, t) {
                            return e.replace(t, ``)
                        }, a);
                        o !== `` && o !== `*` && t.add(o)
                    }
                }
            } catch (e) {
                r.e(e)
            } finally {
                r.f()
            }
            return t
        };

    function ip(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1];
        if (yc) {
            var n;
            if (t) n = e;
            else if (Z.searchPseudoElementsFullScan) n = e.querySelectorAll(`*`);
            else {
                var r = new Set,
                    i = Xs(document.styleSheets),
                    a;
                try {
                    for (i.s(); !(a = i.n()).done;) {
                        var o = a.value;
                        try {
                            var s = Xs(o.cssRules),
                                c;
                            try {
                                for (s.s(); !(c = s.n()).done;) {
                                    var l = c.value,
                                        u = Xs(rp(l.selectorText)),
                                        d;
                                    try {
                                        for (u.s(); !(d = u.n()).done;) {
                                            var f = d.value;
                                            r.add(f)
                                        }
                                    } catch (e) {
                                        u.e(e)
                                    } finally {
                                        u.f()
                                    }
                                }
                            } catch (e) {
                                s.e(e)
                            } finally {
                                s.f()
                            }
                        } catch (e) {
                            Z.searchPseudoElementsWarnings && console.warn(`Font Awesome: cannot parse stylesheet: ${o.href} (${e.message})
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`)
                        }
                    }
                } catch (e) {
                    i.e(e)
                } finally {
                    i.f()
                }
                if (!r.size) return;
                var p = Array.from(r).join(`, `);
                try {
                    n = e.querySelectorAll(p)
                } catch {}
            }
            return new Promise(function(e, t) {
                var r = ju(n).filter(tp).map(ep),
                    i = uf.begin(`searchPseudoElements`);
                wf(), Promise.all(r).then(function() {
                    i(), Tf(), e()
                }).catch(function() {
                    i(), Tf(), t()
                })
            })
        }
    }
    var ap = {
            hooks: function() {
                return {
                    mutationObserverCallbacks: function(e) {
                        return e.pseudoElementsCallback = ip, e
                    }
                }
            },
            provides: function(e) {
                e.pseudoElements2svg = function(e) {
                    var t = e.node,
                        n = t === void 0 ? gc : t;
                    Z.searchPseudoElements && ip(n)
                }
            }
        },
        op = !1,
        sp = {
            mixout: function() {
                return {
                    dom: {
                        unwatch: function() {
                            wf(), op = !0
                        }
                    }
                }
            },
            hooks: function() {
                return {
                    bootstrap: function() {
                        Df(zd(`mutationObserverCallbacks`, {}))
                    },
                    noAuto: function() {
                        Of()
                    },
                    watch: function(e) {
                        var t = e.observeMutationsRoot;
                        op ? Tf() : Df(zd(`mutationObserverCallbacks`, {
                            observeMutationsRoot: t
                        }))
                    }
                }
            }
        },
        cp = function(e) {
            return e.toLowerCase().split(` `).reduce(function(e, t) {
                var n = t.toLowerCase().split(`-`),
                    r = n[0],
                    i = n.slice(1).join(`-`);
                if (r && i === `h`) return e.flipX = !0, e;
                if (r && i === `v`) return e.flipY = !0, e;
                if (i = parseFloat(i), isNaN(i)) return e;
                switch (r) {
                    case `grow`:
                        e.size += i;
                        break;
                    case `shrink`:
                        e.size -= i;
                        break;
                    case `left`:
                        e.x -= i;
                        break;
                    case `right`:
                        e.x += i;
                        break;
                    case `up`:
                        e.y -= i;
                        break;
                    case `down`:
                        e.y += i;
                        break;
                    case `rotate`:
                        e.rotate += i
                }
                return e
            }, {
                size: 16,
                x: 0,
                y: 0,
                flipX: !1,
                flipY: !1,
                rotate: 0
            })
        },
        lp = {
            mixout: function() {
                return {
                    parse: {
                        transform: function(e) {
                            return cp(e)
                        }
                    }
                }
            },
            hooks: function() {
                return {
                    parseNodeAttributes: function(e, t) {
                        var n = t.getAttribute(`data-fa-transform`);
                        return n && (e.transform = cp(n)), e
                    }
                }
            },
            provides: function(e) {
                e.generateAbstractTransformGrouping = function(e) {
                    var t = e.main,
                        n = e.transform,
                        r = e.containerWidth,
                        i = e.iconWidth,
                        a = {
                            outer: {
                                transform: `translate(${r/2} 256)`
                            },
                            inner: {
                                transform: `${`translate(${n.x*32}, ${n.y*32}) `} ${`scale(${n.size/16*(n.flipX?-1:1)}, ${n.size/16*(n.flipY?-1:1)}) `} ${`rotate(${n.rotate} 0 0)`}`
                            },
                            path: {
                                transform: `translate(${i/2*-1} -256)`
                            }
                        };
                    return {
                        tag: `g`,
                        attributes: X({}, a.outer),
                        children: [{
                            tag: `g`,
                            attributes: X({}, a.inner),
                            children: [{
                                tag: t.icon.tag,
                                children: t.icon.children,
                                attributes: X(X({}, t.icon.attributes), a.path)
                            }]
                        }]
                    }
                }
            }
        },
        up = {
            x: 0,
            y: 0,
            width: `100%`,
            height: `100%`
        };

    function dp(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
        return e.attributes && (e.attributes.fill || t) && (e.attributes.fill = `black`), e
    }

    function fp(e) {
        return e.tag === `g` ? e.children : [e]
    }
    Rd([Uu, Vf, Hf, Uf, Wf, ap, sp, lp, {
        hooks: function() {
            return {
                parseNodeAttributes: function(e, t) {
                    var n = t.getAttribute(`data-fa-mask`),
                        r = n ? Od(n.split(` `).map(function(e) {
                            return e.trim()
                        })) : Sd();
                    return r.prefix ||= xd(), e.mask = r, e.maskId = t.getAttribute(`data-fa-mask-id`), e
                }
            }
        },
        provides: function(e) {
            e.generateAbstractMask = function(e) {
                var t = e.children,
                    n = e.attributes,
                    r = e.main,
                    i = e.mask,
                    a = e.maskId,
                    o = e.transform,
                    s = r.width,
                    c = r.icon,
                    l = i.width,
                    u = i.icon,
                    d = Lu({
                        transform: o,
                        containerWidth: l,
                        iconWidth: s
                    }),
                    f = {
                        tag: `rect`,
                        attributes: X(X({}, up), {}, {
                            fill: `white`
                        })
                    },
                    p = c.children ? {
                        children: c.children.map(dp)
                    } : {},
                    m = {
                        tag: `g`,
                        attributes: X({}, d.inner),
                        children: [dp(X({
                            tag: c.tag,
                            attributes: X(X({}, c.attributes), d.path)
                        }, p))]
                    },
                    h = {
                        tag: `g`,
                        attributes: X({}, d.outer),
                        children: [m]
                    },
                    g = `mask-${a||Au()}`,
                    _ = `clip-${a||Au()}`,
                    v = {
                        tag: `mask`,
                        attributes: X(X({}, up), {}, {
                            id: g,
                            maskUnits: `userSpaceOnUse`,
                            maskContentUnits: `userSpaceOnUse`
                        }),
                        children: [f, h]
                    },
                    y = {
                        tag: `defs`,
                        children: [{
                            tag: `clipPath`,
                            attributes: {
                                id: _
                            },
                            children: fp(u)
                        }, v]
                    };
                return t.push(y, {
                    tag: `rect`,
                    attributes: X({
                        fill: `currentColor`,
                        "clip-path": `url(#${_})`,
                        mask: `url(#${g})`
                    }, up)
                }), {
                    children: t,
                    attributes: n
                }
            }
        }
    }, {
        provides: function(e) {
            var t = !1;
            hc.matchMedia && (t = hc.matchMedia(`(prefers-reduced-motion: reduce)`).matches), e.missingIconAbstract = function() {
                var e = [],
                    n = {
                        fill: `currentColor`
                    },
                    r = {
                        attributeType: `XML`,
                        repeatCount: `indefinite`,
                        dur: `2s`
                    };
                e.push({
                    tag: `path`,
                    attributes: X(X({}, n), {}, {
                        d: `M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`
                    })
                });
                var i = X(X({}, r), {}, {
                        attributeName: `opacity`
                    }),
                    a = {
                        tag: `circle`,
                        attributes: X(X({}, n), {}, {
                            cx: `256`,
                            cy: `364`,
                            r: `28`
                        }),
                        children: []
                    };
                return t || a.children.push({
                    tag: `animate`,
                    attributes: X(X({}, r), {}, {
                        attributeName: `r`,
                        values: `28;14;28;28;14;28;`
                    })
                }, {
                    tag: `animate`,
                    attributes: X(X({}, i), {}, {
                        values: `1;0;1;1;0;1;`
                    })
                }), e.push(a), e.push({
                    tag: `path`,
                    attributes: X(X({}, n), {}, {
                        opacity: `1`,
                        d: `M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`
                    }),
                    children: t ? [] : [{
                        tag: `animate`,
                        attributes: X(X({}, i), {}, {
                            values: `1;0;0;0;0;1;`
                        })
                    }]
                }), t || e.push({
                    tag: `path`,
                    attributes: X(X({}, n), {}, {
                        opacity: `0`,
                        d: `M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`
                    }),
                    children: [{
                        tag: `animate`,
                        attributes: X(X({}, i), {}, {
                            values: `0;0;1;1;0;0;`
                        })
                    }]
                }), {
                    tag: `g`,
                    attributes: {
                        class: `missing`
                    },
                    children: e
                }
            }
        }
    }, {
        hooks: function() {
            return {
                parseNodeAttributes: function(e, t) {
                    var n = t.getAttribute(`data-fa-symbol`);
                    return e.symbol = n === null ? !1 : n === `` || n, e
                }
            }
        }
    }], {
        mixoutsTo: Wd
    }), Wd.noAuto, Wd.config;
    var pp = Wd.library;
    Wd.dom, Wd.parse;
    var mp = Wd.findIconDefinition;
    Wd.toHtml, Wd.icon, Wd.layer, Wd.text, Wd.counter;
    var hp = (e, t) => {
            let n = e.__vccOpts || e;
            for (let [e, r] of t) n[e] = r;
            return n
        },
        gp = xr({
            name: `FontAwesome`,
            props: {
                icon: {
                    type: String,
                    required: !0
                },
                type: {
                    type: String,
                    default: `fas`,
                    required: !1
                },
                class: String
            },
            setup(e) {
                let t = q(() => mp({
                    prefix: e.type,
                    iconName: e.icon
                }));
                return {
                    width: q(() => t.value.icon[0]),
                    height: q(() => t.value.icon[1]),
                    svgPath: q(() => t.value.icon[4])
                }
            }
        }),
        _p = [`viewBox`],
        vp = [`d`];

    function yp(e, t, n, r, i, a) {
        return V(), H(`svg`, {
            xmlns: `http://www.w3.org/2000/svg`,
            class: P(e.$props.class),
            viewBox: `0 0 ${e.width} ${e.height}`
        }, [U(`path`, {
            fill: `currentColor`,
            d: e.svgPath
        }, null, 8, vp)], 10, _p)
    }
    var bp = hp(gp, [
        [`render`, yp]
    ]);
    pp.add({
        prefix: `fas`,
        iconName: `star`,
        icon: [576, 512, [11088, 61446], `f005`, `M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z`]
    }, {
        prefix: `fas`,
        iconName: `gear`,
        icon: [512, 512, [9881, `cog`], `f013`, `M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z`]
    }, {
        prefix: `fas`,
        iconName: `user`,
        icon: [448, 512, [128100, 62144, 62470, `user-alt`, `user-large`], `f007`, `M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z`]
    }, {
        prefix: `fas`,
        iconName: `heart`,
        icon: [512, 512, [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578], `f004`, `M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z`]
    }, {
        prefix: `fas`,
        iconName: `xmark`,
        icon: [384, 512, [128473, 10005, 10006, 10060, 215, `close`, `multiply`, `remove`, `times`], `f00d`, `M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z`]
    }, {
        prefix: `fas`,
        iconName: `share`,
        icon: [512, 512, [`mail-forward`], `f064`, `M307.8 18.4c-12 5-19.8 16.6-19.8 29.6l0 80-112 0c-97.2 0-176 78.8-176 176 0 113.3 81.5 163.9 100.2 174.1 2.5 1.4 5.3 1.9 8.1 1.9 10.9 0 19.7-8.9 19.7-19.7 0-7.5-4.3-14.4-9.8-19.5-9.4-8.8-22.2-26.4-22.2-56.7 0-53 43-96 96-96l96 0 0 80c0 12.9 7.8 24.6 19.8 29.6s25.7 2.2 34.9-6.9l160-160c12.5-12.5 12.5-32.8 0-45.3l-160-160c-9.2-9.2-22.9-11.9-34.9-6.9z`]
    }, {
        prefix: `fas`,
        iconName: `hashtag`,
        icon: [512, 512, [62098], `23`, `M214.7 .7c17.3 3.7 28.3 20.7 24.6 38l-19.1 89.3 126.5 0 22-102.7C372.4 8 389.4-3 406.7 .7s28.3 20.7 24.6 38L412.2 128 480 128c17.7 0 32 14.3 32 32s-14.3 32-32 32l-81.6 0-27.4 128 67.8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-81.6 0-22 102.7c-3.7 17.3-20.7 28.3-38 24.6s-28.3-20.7-24.6-38l19.1-89.3-126.5 0-22 102.7c-3.7 17.3-20.7 28.3-38 24.6s-28.3-20.7-24.6-38L99.8 384 32 384c-17.7 0-32-14.3-32-32s14.3-32 32-32l81.6 0 27.4-128-67.8 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l81.6 0 22-102.7C180.4 8 197.4-3 214.7 .7zM206.4 192l-27.4 128 126.5 0 27.4-128-126.5 0z`]
    }, {
        prefix: `fas`,
        iconName: `envelope`,
        icon: [512, 512, [128386, 9993, 61443], `f0e0`, `M48 64c-26.5 0-48 21.5-48 48 0 15.1 7.1 29.3 19.2 38.4l208 156c17.1 12.8 40.5 12.8 57.6 0l208-156c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48L48 64zM0 196L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-188-198.4 148.8c-34.1 25.6-81.1 25.6-115.2 0L0 196z`]
    }, {
        prefix: `fab`,
        iconName: `twitter`,
        icon: [512, 512, [], `f099`, `M459.4 151.7c.3 4.5 .3 9.1 .3 13.6 0 138.7-105.6 298.6-298.6 298.6-59.5 0-114.7-17.2-161.1-47.1 8.4 1 16.6 1.3 25.3 1.3 49.1 0 94.2-16.6 130.3-44.8-46.1-1-84.8-31.2-98.1-72.8 6.5 1 13 1.6 19.8 1.6 9.4 0 18.8-1.3 27.6-3.6-48.1-9.7-84.1-52-84.1-103l0-1.3c14 7.8 30.2 12.7 47.4 13.3-28.3-18.8-46.8-51-46.8-87.4 0-19.5 5.2-37.4 14.3-53 51.7 63.7 129.3 105.3 216.4 109.8-1.6-7.8-2.6-15.9-2.6-24 0-57.8 46.8-104.9 104.9-104.9 30.2 0 57.5 12.7 76.7 33.1 23.7-4.5 46.5-13.3 66.6-25.3-7.8 24.4-24.4 44.8-46.1 57.8 21.1-2.3 41.6-8.1 60.4-16.2-14.3 20.8-32.2 39.3-52.6 54.3z`]
    }, {
        prefix: `fas`,
        iconName: `right-from-bracket`,
        icon: [512, 512, [`sign-out-alt`], `f2f5`, `M505 273c9.4-9.4 9.4-24.6 0-33.9L361 95c-6.9-6.9-17.2-8.9-26.2-5.2S320 102.3 320 112l0 80-112 0c-26.5 0-48 21.5-48 48l0 32c0 26.5 21.5 48 48 48l112 0 0 80c0 9.7 5.8 18.5 14.8 22.2s19.3 1.7 26.2-5.2L505 273zM160 96c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 32C43 32 0 75 0 128L0 384c0 53 43 96 96 96l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l64 0z`]
    }, {
        prefix: `fas`,
        iconName: `money-bill`,
        icon: [512, 512, [], `f0d6`, `M64 64C28.7 64 0 92.7 0 128L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L64 64zm192 96a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm192 24c0 4.4-3.6 8.1-8 7.5-29-3.6-51.9-26.6-55.5-55.5-.5-4.4 3.1-8 7.5-8l48 0c4.4 0 8 3.6 8 8l0 48zM64 328c0-4.4 3.6-8.1 8-7.5 29 3.6 51.9 26.6 55.5 55.5 .5 4.4-3.1 8-7.5 8l-48 0c-4.4 0-8-3.6-8-8l0-48zm8-136.5c-4.4 .5-8-3.1-8-7.5l0-48c0-4.4 3.6-8 8-8l48 0c4.4 0 8.1 3.6 7.5 8-3.6 29-26.6 51.9-55.5 55.5zm368 129c4.4-.5 8 3.1 8 7.5l0 48c0 4.4-3.6 8-8 8l-48 0c-4.4 0-8.1-3.6-7.5-8 3.6-29 26.6-51.9 55.5-55.5z`]
    }, {
        prefix: `fas`,
        iconName: `book-open`,
        icon: [512, 512, [128214, 128366], `f518`, `M256 141.3l0 309.3 .5-.2C311.1 427.7 369.7 416 428.8 416l19.2 0 0-320-19.2 0c-42.2 0-84.1 8.4-123.1 24.6-16.8 7-33.4 13.9-49.7 20.7zM230.9 61.5L256 72 281.1 61.5C327.9 42 378.1 32 428.8 32L464 32c26.5 0 48 21.5 48 48l0 352c0 26.5-21.5 48-48 48l-35.2 0c-50.7 0-100.9 10-147.7 29.5l-12.8 5.3c-7.9 3.3-16.7 3.3-24.6 0l-12.8-5.3C184.1 490 133.9 480 83.2 480L48 480c-26.5 0-48-21.5-48-48L0 80C0 53.5 21.5 32 48 32l35.2 0c50.7 0 100.9 10 147.7 29.5z`]
    }, {
        prefix: `fas`,
        iconName: `hourglass`,
        icon: [384, 512, [9203, 62032, `hourglass-empty`], `f254`, `M0 32C0 14.3 14.3 0 32 0L352 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 67.9 67.9c30 30 46.9 70.7 46.9 113.1l0 11c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l0-11c0-42.4 16.9-83.1 46.9-113.1l67.9-67.9-67.9-67.9C48.9 158.1 32 117.4 32 75l0-11C14.3 64 0 49.7 0 32zM96 64l0 11c0 25.5 10.1 49.9 28.1 67.9l67.9 67.9 67.9-67.9c18-18 28.1-42.4 28.1-67.9l0-11-192 0zm0 384l192 0 0-11c0-25.5-10.1-49.9-28.1-67.9l-67.9-67.9-67.9 67.9c-18 18-28.1 42.4-28.1 67.9l0 11z`]
    }, {
        prefix: `fas`,
        iconName: `triangle-exclamation`,
        icon: [512, 512, [9888, `exclamation-triangle`, `warning`], `f071`, `M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z`]
    }, {
        prefix: `fas`,
        iconName: `circle-check`,
        icon: [512, 512, [61533, `check-circle`], `f058`, `M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z`]
    });
    var xp = 8e3,
        Sp = {
            ISSUE_AUTH_TOKEN: `issueAuthToken`,
            REVOKE_AUTH_TOKEN: `revokeAuthToken`,
            FETCH: `fetch`
        },
        Cp = `__fmfm_date__`;

    function wp(e) {
        return e instanceof Date ? {
            [Cp]: e.toISOString()
        } : Array.isArray(e) ? e.map(wp) : e && typeof e == `object` ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, wp(t)])) : e
    }

    function Tp(e) {
        return chrome.runtime.sendMessage(e)
    }
    var Ep = 12,
        Dp = 80;

    function Op(e) {
        if (!e) return;
        let t = {};
        for (let [n, r] of Object.entries(e).slice(0, Ep)) r !== void 0 && (typeof r == `string` ? t[n.slice(0, 32)] = r.slice(0, Dp) : typeof r == `number` ? t[n.slice(0, 32)] = Number.isFinite(r) ? Math.round(r * 100) / 100 : null : (typeof r == `boolean` || r === null) && (t[n.slice(0, 32)] = r));
        return Object.keys(t).length ? t : void 0
    }

    function kp(e, t, n, r = Date.now()) {
        let i = {
            n: e,
            t: r
        };
        n && (i.a = n);
        let a = Op(t);
        return a && (i.p = a), i
    }

    function Ap(e, t, n) {
        try {
            chrome.runtime.sendMessage({
                type: `analytics/track`,
                event: kp(e, t, n)
            }).catch(() => {})
        } catch {}
    }
    var jp = 5e3,
        Mp = 9e5,
        Np = Us(`auth`, () => {
            let e = L(null),
                t = L(null),
                n = q(() => e.value !== null),
                r = L(!1),
                i = L(!1),
                a = L(``);
            async function o({
                interactive: t
            }) {
                r.value = !0;
                try {
                    let n = await Tp({
                        type: `auth/login`,
                        interactive: t
                    });
                    e.value = n?.ok ? n.user : null
                } catch (t) {
                    console.log(t), e.value = null
                } finally {
                    r.value = !1
                }
            }
            async function s({
                interactive: e
            }) {
                await f(), await o({
                    interactive: e
                })
            }
            async function c() {
                let t = await Tp({
                    type: `auth/refresh`
                });
                t?.ok && (e.value = t.user)
            }
            async function l(t) {
                e.value?.userId && await Tp({
                    type: `data/addResult`,
                    data: wp(t)
                })
            }
            async function u(t, n) {
                e.value?.userId && await Tp({
                    type: `data/setSetting`,
                    target: n,
                    data: JSON.parse(JSON.stringify(t))
                })
            }
            async function d() {
                if (e.value?.userId) return Tp({
                    type: `data/getSetting`
                })
            }
            async function f() {
                Ap(`logout`), e.value = null, await Tp({
                    type: `auth/logout`
                })
            }
            async function p(e) {
                if (!i.value) {
                    i.value = !0, a.value = ``;
                    try {
                        let t = await Tp({
                            type: `billing/checkout`,
                            returnUrl: location.href,
                            source: e
                        });
                        if (!t?.ok) {
                            a.value = t?.error ?? `決済ページを開けませんでした`;
                            return
                        }
                        t.alreadySubscribed || g()
                    } finally {
                        i.value = !1
                    }
                }
            }
            async function m(e) {
                if (!i.value) {
                    i.value = !0, a.value = ``;
                    try {
                        let t = await Tp({
                            type: `billing/portal`,
                            returnUrl: location.href,
                            source: e
                        });
                        t?.ok ? window.addEventListener(`focus`, () => c().catch(() => {}), {
                            once: !0
                        }) : a.value = t?.error ?? `契約ページを開けませんでした`
                    } finally {
                        i.value = !1
                    }
                }
            }
            let h = null;

            function g() {
                if (h) return;
                let t = Date.now(),
                    n = async () => {
                        await c().catch(() => {}), (e.value?.isVIP || Date.now() - t > Mp) && r()
                    }, r = () => {
                        h && clearInterval(h), h = null, window.removeEventListener(`focus`, n)
                    };
                h = setInterval(n, jp), window.addEventListener(`focus`, n)
            }
            return {
                user: e,
                isAuthenticated: n,
                token: t,
                addFmfmResult: l,
                login: o,
                loginWithRetry: s,
                logout: f,
                refreshUser: c,
                setFmfmSetting: u,
                getFmfmSetting: d,
                checkout: p,
                openPortal: m,
                billingBusy: i,
                billingError: a,
                waiting: r
            }
        }),
        Pp = Us(`warning`, () => {
            let e = L(``),
                t = L(100),
                n = L(0),
                r = L(!1),
                i = L(!1),
                a = L(!1),
                o = L(`waiting`),
                s = L(null),
                c = L(null),
                l = (e, t) => new Promise(n => {
                    let r = setTimeout(() => n(`done`), e);
                    t.addEventListener(`abort`, () => {
                        clearTimeout(r), n(`aborted`)
                    }, {
                        once: !0
                    })
                });
            return {
                mode: o,
                visible: i,
                message: e,
                showIndicator: r,
                dispatchMessage: async (u = {
                    text: ``,
                    time: 3e3,
                    timerate: 100,
                    mode: `warning`
                }) => {
                    if (console.log(`dispatchMessage`), u.mode === `warning` && Ap(`warning`, {
                            text: u.text
                        }), a.value) return `busy`;
                    a.value = !0, n.value = u.time, e.value = u.text, r.value = !0, o.value = u.mode, i.value = !0, c.value = new AbortController;
                    let {
                        signal: d
                    } = c.value, f = 0, p = u.time / u.timerate;
                    s.value = setInterval(() => {
                        f >= p ? (clearInterval(s.value), s.value = null) : (t.value = (p - f) / p * 100, n.value = u.time - f * u.timerate, f += 1)
                    }, u.timerate);
                    let m = await l(u.time, d);
                    return i.value = !1, r.value = !1, a.value = !1, s.value &&= (clearInterval(s.value), null), m
                },
                showPermanentMessage: (t = {
                    text: ``,
                    time: 3e3,
                    timerate: 100,
                    mode: `warning`
                }) => {
                    o.value = t.mode, e.value = t.text, i.value = !0
                },
                hidePermanentMessage: () => {
                    i.value = !1, r.value = !1, a.value = !1, s.value &&= (clearInterval(s.value), null)
                },
                stopWaiting: () => {
                    c.value &&= (c.value.abort(), null)
                },
                remainSeconds: n,
                percentage: t
            }
        }),
        Fp = async (e = `unknown`) => {
            Ap(`checkout_click`, {
                source: e
            }), await Np().checkout(e), Lp()
        }, Ip = async (e, t = `unknown`) => {
            let n = Np();
            e ? await n.openPortal(t) : (Ap(`checkout_click`, {
                source: t
            }), await n.checkout(t)), Lp()
        }, Lp = () => {
            let e = Np().billingError;
            e && Pp().dispatchMessage({
                text: e,
                time: 4e3,
                timerate: 100,
                mode: `warning`
            })
        }, Q = e => new Promise(t => setTimeout(t, e)), Rp = e => {
            window.open(e)
        }, zp = () => {
            Rp(`https://twitter.com/fmfm_kun`)
        }, Bp = () => {
            Rp(`https://fmfmkun.com/privacypolicy`)
        }, Vp = (e, t) => Math.floor(Math.random() * (t - e + 1) + e), Hp = (e, t) => Vp(e * 1e3, t * 1e3), Up = async (e = 3e3, t = !1) => {
            window.scrollBy(0, -100), await Q(1500), window.scrollTo({
                left: 0,
                top: document.body.scrollHeight,
                behavior: `smooth`
            }), await Q(e)
        }, Wp = () => !!navigator.userAgent.match(/iPhone|Android.+Mobile/), Gp = (e, t = {
            method: `GET`
        }) => new Promise((n, r) => {
            chrome.runtime.sendMessage({
                url: e,
                options: t,
                type: Sp.FETCH
            }, e => {
                let [t, i] = e;
                if (t === null) r(i);
                else {
                    let e = t.body ? new Blob([t.body]) : void 0;
                    n(new Response(e, {
                        status: t.status,
                        statusText: t.statusText
                    }))
                }
            })
        }).then(e => e?.text()).then(e => e ? JSON.parse(e) : {}).catch(e => {
            console.log(e)
        });

    function Kp() {
        return {
            setLocalStorage: e => new Promise(t => {
                chrome.storage.local.set(e, () => {
                    t()
                })
            }),
            getLocalStorage: e => new Promise(t => {
                chrome.storage.local.get(e, n => {
                    t(e ? n[e] : n)
                })
            }),
            setSyncStorage: e => new Promise(t => {
                chrome.storage.sync.set(e, () => {
                    t()
                })
            }),
            getSyncStorage: e => new Promise(t => {
                chrome.storage.sync.get(e, n => {
                    t(e ? n[e] : n)
                })
            }),
            addStorangeChangeEventListener: (e, t) => {
                chrome.storage.onChanged.addListener(n => {
                    t(n?.[e]?.oldValue, n?.[e]?.newValue)
                })
            }
        }
    }
    var qp = Us(`timer`, () => {
            let e = L(`00:00`),
                t = L(new Date().getDate());
            return Ir(() => {
                t.value = new Date().getDate(), setInterval(async () => {
                    let n = new Date,
                        r = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1).getTime() - n.getTime(),
                        i = Math.floor(r / 1e3 / 60 / 60),
                        a = Math.floor(r / 1e3 / 60) % 60,
                        o = Math.floor(r / 1e3) % 60,
                        s = i < 10 ? `0` + i : i,
                        c = a < 10 ? `0` + a : a,
                        l = o < 10 ? `0` + o : o;
                    e.value = `${s}:${c}:${l}`, t.value = n.getDate()
                }, 1e3)
            }), {
                date: t,
                timer: e
            }
        }),
        {
            setLocalStorage: Jp,
            getLocalStorage: Yp
        } = Kp(),
        Xp = 0,
        Zp = async () => {
            Xp = await Yp(`count`) ?? 0
        }, Qp = Us(`counter`, () => {
            let e = qp(),
                t = Np(),
                {
                    date: n
                } = J(e),
                {
                    user: r
                } = J(t),
                i = L(Xp),
                a = async () => {
                    n.value != new Date().getDate() && await s()
                };
            z(n, async () => {
                r.value?.isVIP || await s()
            });
            let o = async (e = !0) => {
                i.value += 1, e && await Jp({
                    count: i.value
                })
            }, s = async () => {
                i.value = 0, await Jp({
                    count: 0
                })
            };
            return {
                count: i,
                init: a,
                countup: o,
                reset: s
            }
        });

    function $p(e, t) {
        return De() ? (Oe(e, t), !0) : !1
    }
    var em = new WeakMap,
        tm = (...e) => {
            let t = e[0],
                n = Ba()?.proxy ?? De();
            if (n == null && !Yn()) throw Error(`injectLocal must be called in setup`);
            return n && em.has(n) && t in em.get(n) ? em.get(n)[t] : Jn(...e)
        },
        nm = typeof window < `u` && typeof document < `u`;
    typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
    var rm = Object.prototype.toString,
        im = e => rm.call(e) === `[object Object]`;

    function am(e) {
        return e.endsWith(`rem`) ? Number.parseFloat(e) * 16 : Number.parseFloat(e)
    }

    function om(e) {
        return Array.isArray(e) ? e : [e]
    }

    function sm(e) {
        return e || Ba()
    }

    function cm(e, t = !0, n) {
        sm(n) ? Ir(e, n) : t ? e() : An(e)
    }

    function lm(e, t, n) {
        return z(e, t, {
            ...n,
            immediate: !0
        })
    }
    var um = nm ? window : void 0;
    nm && window.document, nm && window.navigator, nm && window.location;

    function dm(e) {
        let t = nn(e);
        return t?.$el ?? t
    }

    function fm(...e) {
        let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)),
            n = q(() => {
                let t = om(nn(e[0])).filter(e => e != null);
                return t.every(e => typeof e != `string`) ? t : void 0
            });
        return lm(() => [n.value?.map(e => dm(e)) ?? [um].filter(e => e != null), om(nn(n.value ? e[1] : e[0])), om(R(n.value ? e[2] : e[1])), nn(n.value ? e[3] : e[2])], ([e, n, r, i], a, o) => {
            if (!e?.length || !n?.length || !r?.length) return;
            let s = im(i) ? {
                    ...i
                } : i,
                c = e.flatMap(e => n.flatMap(n => r.map(r => t(e, n, r, s))));
            o(() => {
                c.forEach(e => e())
            })
        }, {
            flush: `post`
        })
    }

    function pm() {
        let e = Qt(!1),
            t = Ba();
        return t && Ir(() => {
            e.value = !0
        }, t), e
    }

    function mm(e) {
        let t = pm();
        return q(() => (t.value, !!e()))
    }
    var hm = Symbol(`vueuse-ssr-width`);

    function gm() {
        let e = Yn() ? tm(hm, null) : null;
        return typeof e == `number` ? e : void 0
    }

    function _m(e, t = {}) {
        let {
            window: n = um,
            ssrWidth: r = gm()
        } = t, i = mm(() => n && `matchMedia` in n && typeof n.matchMedia == `function`), a = Qt(typeof r == `number`), o = Qt(), s = Qt(!1);
        return Qn(() => {
            if (a.value) {
                a.value = !i.value;
                let t = nn(e).split(`,`);
                s.value = t.some(e => {
                    let t = e.includes(`not all`),
                        n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
                        i = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
                        a = !!(n || i);
                    return n && a && (a = r >= am(n[1])), i && a && (a = r <= am(i[1])), t ? !a : a
                })
            } else i.value && (o.value = n.matchMedia(nn(e)), s.value = o.value.matches)
        }), fm(o, `change`, e => {
            s.value = e.matches
        }, {
            passive: !0
        }), q(() => s.value)
    }

    function vm(e, t, n = {}) {
        let {
            window: r = um,
            ...i
        } = n, a, o = mm(() => r && `ResizeObserver` in r), s = () => {
            a &&= (a.disconnect(), void 0)
        }, c = z(q(() => {
            let t = nn(e);
            return Array.isArray(t) ? t.map(e => dm(e)) : [dm(t)]
        }), e => {
            if (s(), o.value && r) {
                a = new ResizeObserver(t);
                for (let t of e) t instanceof Element && a.observe(t, i)
            }
        }, {
            immediate: !0,
            flush: `post`
        }), l = () => {
            s(), c()
        };
        return $p(l), {
            isSupported: o,
            stop: l
        }
    }

    function ym(e, t = {
        width: 0,
        height: 0
    }, n = {}) {
        let {
            window: r = um,
            box: i = `content-box`
        } = n, a = q(() => {
            var t;
            return (t = dm(e)) == null || (t = t.namespaceURI) == null ? void 0 : t.includes(`svg`)
        }), o = Qt(t.width), s = Qt(t.height), {
            stop: c
        } = vm(e, ([t]) => {
            let n = i === `border-box` ? t.borderBoxSize : i === `content-box` ? t.contentBoxSize : t.devicePixelContentBoxSize;
            if (r && a.value) {
                let t = dm(e);
                if (t) {
                    let e = t.getBoundingClientRect();
                    o.value = e.width, s.value = e.height
                }
            } else if (n) {
                let e = om(n);
                o.value = e.reduce((e, {
                    inlineSize: t
                }) => e + t, 0), s.value = e.reduce((e, {
                    blockSize: t
                }) => e + t, 0)
            } else o.value = t.contentRect.width, s.value = t.contentRect.height
        }, n);
        cm(() => {
            let n = dm(e);
            if (n && `offsetWidth` in n) {
                if (i === `content-box` && r) {
                    let e = r.getComputedStyle(n),
                        t = Number.parseFloat(e.paddingLeft) + Number.parseFloat(e.paddingRight),
                        i = Number.parseFloat(e.paddingTop) + Number.parseFloat(e.paddingBottom),
                        a = Number.parseFloat(e.borderLeftWidth) + Number.parseFloat(e.borderRightWidth),
                        c = Number.parseFloat(e.borderTopWidth) + Number.parseFloat(e.borderBottomWidth);
                    o.value = n.offsetWidth - t - a, s.value = n.offsetHeight - i - c
                } else o.value = n.offsetWidth, s.value = n.offsetHeight
            } else n && (o.value = t.width, s.value = t.height)
        });
        let l = z(() => dm(e), e => {
            o.value = e ? t.width : 0, s.value = e ? t.height : 0
        });

        function u() {
            c(), l()
        }
        return {
            width: o,
            height: s,
            stop: u
        }
    }

    function bm(e = {}) {
        let {
            window: t = um,
            initialWidth: n = 1 / 0,
            initialHeight: r = 1 / 0,
            listenOrientation: i = !0,
            includeScrollbar: a = !0,
            type: o = `inner`
        } = e, s = Qt(n), c = Qt(r), l = () => {
            if (t) {
                if (o === `outer`) s.value = t.outerWidth, c.value = t.outerHeight;
                else if (o === `visual` && t.visualViewport) {
                    let {
                        width: e,
                        height: n,
                        scale: r
                    } = t.visualViewport;
                    s.value = Math.round(e * r), c.value = Math.round(n * r)
                } else a ? (s.value = t.innerWidth, c.value = t.innerHeight) : (s.value = t.document.documentElement.clientWidth, c.value = t.document.documentElement.clientHeight)
            }
        };
        l(), cm(l);
        let u = {
            passive: !0
        };
        return fm(`resize`, l, u), t && o === `visual` && t.visualViewport && fm(t.visualViewport, `resize`, l, u), i && z(_m(`(orientation: portrait)`), () => l()), {
            width: s,
            height: c
        }
    }
    var xm = Us(`setting`, () => {
            let e = Np(),
                {
                    isAuthenticated: t
                } = J(e),
                {
                    setLocalStorage: n,
                    getLocalStorage: r
                } = Kp(),
                i = Bt({
                    Pairs: {
                        fmfmInterval: .8,
                        limit: 50,
                        fmfmRandom: !1,
                        goodPercentage: 100,
                        autoReload: !0,
                        fmfmPopup: !1,
                        fmfmNoLimit: !0,
                        countLimit: 2e3,
                        saveMemory: !1,
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 3e3
                        },
                        fmfmSpeed: {
                            min: .5,
                            max: 1.5
                        },
                        pairsFmfmRule: {
                            reload: {
                                enable: !0,
                                count: 400
                            }
                        }
                    },
                    With: {
                        fmfmInterval: .8,
                        limit: 50,
                        fmfmRandom: !1,
                        goodPercentage: 100,
                        autoReload: !0,
                        fmfmPopup: !1,
                        fmfmNoLimit: !0,
                        countLimit: 2e3,
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 3e3
                        },
                        fmfmSpeed: {
                            min: .5,
                            max: 1
                        },
                        withFmfmRule: {
                            reload: {
                                enable: !1,
                                count: 500
                            }
                        }
                    },
                    Tinder: {
                        fmfmInterval: .8,
                        limit: 50,
                        fmfmRandom: !1,
                        goodPercentage: 95,
                        autoReload: !0,
                        fmfmPopup: !1,
                        fmfmNoLimit: !1,
                        countLimit: 3e3,
                        autoMessage: !1,
                        message: `はじめまして！`,
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 3e3
                        },
                        fmfmSpeed: {
                            min: .5,
                            max: 1
                        },
                        tinderSwipeRule: {
                            distanceLimit: 60,
                            nopeBot: !1,
                            nopeOverDistance: !1,
                            nopeRandom: !1,
                            nopeRandomPercentage: 5
                        }
                    },
                    Tokare: {
                        fmfmInterval: .8,
                        limit: 1 / 0,
                        fmfmRandom: !1,
                        goodPercentage: 100,
                        autoReload: !0,
                        fmfmPopup: !1,
                        fmfmNoLimit: !0,
                        countLimit: 2e3,
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 1e3
                        },
                        fmfmSpeed: {
                            min: 1,
                            max: 3
                        },
                        tokareFmfmRule: {
                            autoLike: !1
                        }
                    }
                });
            return z(t, async () => {
                let t = await e.getFmfmSetting(),
                    n = {
                        ...i.Pairs,
                        ...t?.Pairs
                    },
                    r = {
                        ...i.Tinder,
                        ...t?.Tinder
                    },
                    a = {
                        ...i.With,
                        ...t?.With
                    };
                i.Pairs = n, i.Tinder = r, i.With = a
            }), Ir(async () => {
                let e = await r(`tokareSetting`),
                    t = {
                        ...i.Tokare,
                        ...e
                    };
                i.Tokare = t
            }), {
                setting: i,
                recommendSetting: {
                    Pairs: {
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 3e3
                        },
                        fmfmSpeed: {
                            min: .5,
                            max: 1.5
                        }
                    },
                    With: {
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 3e3
                        },
                        fmfmSpeed: {
                            min: .5,
                            max: 1
                        }
                    },
                    Tinder: {
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 3e3
                        },
                        fmfmSpeed: {
                            min: .5,
                            max: 1
                        }
                    },
                    Tokare: {
                        fmfmStopRule: {
                            stopWhenOverCount: !0,
                            countLimit: 1e3
                        },
                        fmfmSpeed: {
                            min: 1,
                            max: 10
                        }
                    }
                },
                save: async t => {
                    t == `Tokare` ? await n({
                        tokareSetting: i.Tokare
                    }) : await e.setFmfmSetting(i[t], t)
                },
                updateSpeed: (e, t, n) => {
                    i[e] = {
                        ...i[e],
                        fmfmSpeed: {
                            min: t,
                            max: n
                        }
                    }
                }
            }
        }),
        Sm = e => e ? e.email == `munroyello@gmail.com` || e.email == `gaugausgaush1@gmail.com` : !1;

    function Cm(e) {
        return [null, void 0, !1].indexOf(e) !== -1
    }

    function wm(e) {
        return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`) ? e.default : e
    }

    function Tm(e) {
        var t = {
            exports: {}
        };
        return e(t, t.exports), t.exports
    }
    var Em = Tm((function(e, t) {
            e.exports = function() {
                var e = [`decimals`, `thousand`, `mark`, `prefix`, `suffix`, `encoder`, `decoder`, `negativeBefore`, `negative`, `edit`, `undo`];

                function t(e) {
                    return e.split(``).reverse().join(``)
                }

                function n(e, t) {
                    return e.substring(0, t.length) === t
                }

                function r(e, t) {
                    return e.slice(-1 * t.length) === t
                }

                function i(e, t, n) {
                    if ((e[t] || e[n]) && e[t] === e[n]) throw Error(t)
                }

                function a(e) {
                    return typeof e == `number` && isFinite(e)
                }

                function o(e, t) {
                    return e = e.toString().split(`e`), (+((e = (e = Math.round(+(e[0] + `e` + (e[1] ? +e[1] + t : t)))).toString().split(`e`))[0] + `e` + (e[1] ? +e[1] - t : -t))).toFixed(t)
                }

                function s(e, n, r, i, s, c, l, u, d, f, p, m) {
                    var h, g, _, v = m,
                        y = ``,
                        b = ``;
                    return c && (m = c(m)), !!a(m) && (!1 !== e && parseFloat(m.toFixed(e)) === 0 && (m = 0), m < 0 && (h = !0, m = Math.abs(m)), !1 !== e && (m = o(m, e)), (m = m.toString()).indexOf(`.`) === -1 ? _ = m : (_ = (g = m.split(`.`))[0], r && (y = r + g[1])), n && (_ = t(_).match(/.{1,3}/g), _ = t(_.join(t(n)))), h && u && (b += u), i && (b += i), h && d && (b += d), b += _, b += y, s && (b += s), f && (b = f(b, v)), b)
                }

                function c(e, t, i, o, s, c, l, u, d, f, p, m) {
                    var h, g = ``;
                    return p && (m = p(m)), !(!m || typeof m != `string`) && (u && n(m, u) && (m = m.replace(u, ``), h = !0), o && n(m, o) && (m = m.replace(o, ``)), d && n(m, d) && (m = m.replace(d, ``), h = !0), s && r(m, s) && (m = m.slice(0, -1 * s.length)), t && (m = m.split(t).join(``)), i && (m = m.replace(i, `.`)), h && (g += `-`), (g = (g += m).replace(/[^0-9\.\-.]/g, ``)) !== `` && (g = Number(g), l && (g = l(g)), !!a(g) && g))
                }

                function l(t) {
                    var n, r, a, o = {};
                    for (t.suffix === void 0 && (t.suffix = t.postfix), n = 0; n < e.length; n += 1)
                        if ((a = t[r = e[n]]) === void 0) r !== `negative` || o.negativeBefore ? r === `mark` && o.thousand !== `.` ? o[r] = `.` : o[r] = !1 : o[r] = `-`;
                        else if (r === `decimals`) {
                        if (!(a >= 0 && a < 8)) throw Error(r);
                        o[r] = a
                    } else if (r === `encoder` || r === `decoder` || r === `edit` || r === `undo`) {
                        if (typeof a != `function`) throw Error(r);
                        o[r] = a
                    } else {
                        if (typeof a != `string`) throw Error(r);
                        o[r] = a
                    }
                    return i(o, `mark`, `thousand`), i(o, `prefix`, `negative`), i(o, `prefix`, `negativeBefore`), o
                }

                function u(t, n, r) {
                    var i, a = [];
                    for (i = 0; i < e.length; i += 1) a.push(t[e[i]]);
                    return a.push(r), n.apply(``, a)
                }

                function d(e) {
                    if (!(this instanceof d)) return new d(e);
                    typeof e == `object` && (e = l(e), this.to = function(t) {
                        return u(e, s, t)
                    }, this.from = function(t) {
                        return u(e, c, t)
                    })
                }
                return d
            }()
        })),
        Dm = wm(Tm((function(e, t) {
            (function(e) {
                function t(e) {
                    return n(e) && typeof e.from == `function`
                }

                function n(e) {
                    return typeof e == `object` && typeof e.to == `function`
                }

                function r(e) {
                    e.parentElement.removeChild(e)
                }

                function i(e) {
                    return e != null
                }

                function a(e) {
                    e.preventDefault()
                }

                function o(e) {
                    return e.filter((function(e) {
                        return !this[e] && (this[e] = !0)
                    }), {})
                }

                function s(e, t) {
                    return Math.round(e / t) * t
                }

                function c(e, t) {
                    var n = e.getBoundingClientRect(),
                        r = e.ownerDocument,
                        i = r.documentElement,
                        a = _(r);
                    return /webkit.*Chrome.*Mobile/i.test(navigator.userAgent) && (a.x = 0), t ? n.top + a.y - i.clientTop : n.left + a.x - i.clientLeft
                }

                function l(e) {
                    return typeof e == `number` && !isNaN(e) && isFinite(e)
                }

                function u(e, t, n) {
                    n > 0 && (m(e, t), setTimeout((function() {
                        h(e, t)
                    }), n))
                }

                function d(e) {
                    return Math.max(Math.min(e, 100), 0)
                }

                function f(e) {
                    return Array.isArray(e) ? e : [e]
                }

                function p(e) {
                    var t = (e = String(e)).split(`.`);
                    return t.length > 1 ? t[1].length : 0
                }

                function m(e, t) {
                    e.classList && !/\s/.test(t) ? e.classList.add(t) : e.className += ` ` + t
                }

                function h(e, t) {
                    e.classList && !/\s/.test(t) ? e.classList.remove(t) : e.className = e.className.replace(RegExp(`(^|\\b)` + t.split(` `).join(`|`) + `(\\b|$)`, `gi`), ` `)
                }

                function g(e, t) {
                    return e.classList ? e.classList.contains(t) : RegExp(`\\b` + t + `\\b`).test(e.className)
                }

                function _(e) {
                    var t = window.pageXOffset !== void 0,
                        n = (e.compatMode || ``) === `CSS1Compat`;
                    return {
                        x: t ? window.pageXOffset : n ? e.documentElement.scrollLeft : e.body.scrollLeft,
                        y: t ? window.pageYOffset : n ? e.documentElement.scrollTop : e.body.scrollTop
                    }
                }

                function v() {
                    return window.navigator.pointerEnabled ? {
                        start: `pointerdown`,
                        move: `pointermove`,
                        end: `pointerup`
                    } : window.navigator.msPointerEnabled ? {
                        start: `MSPointerDown`,
                        move: `MSPointerMove`,
                        end: `MSPointerUp`
                    } : {
                        start: `mousedown touchstart`,
                        move: `mousemove touchmove`,
                        end: `mouseup touchend`
                    }
                }

                function y() {
                    var e = !1;
                    try {
                        var t = Object.defineProperty({}, "passive", {
                            get: function() {
                                e = !0
                            }
                        });
                        window.addEventListener(`test`, null, t)
                    } catch {}
                    return e
                }

                function b() {
                    return window.CSS && CSS.supports && CSS.supports(`touch-action`, `none`)
                }

                function x(e, t) {
                    return 100 / (t - e)
                }

                function S(e, t, n) {
                    return 100 * t / (e[n + 1] - e[n])
                }

                function C(e, t) {
                    return S(e, e[0] < 0 ? t + Math.abs(e[0]) : t - e[0], 0)
                }

                function w(e, t) {
                    return t * (e[1] - e[0]) / 100 + e[0]
                }

                function T(e, t) {
                    for (var n = 1; e >= t[n];) n += 1;
                    return n
                }

                function E(e, t, n) {
                    if (n >= e.slice(-1)[0]) return 100;
                    var r = T(n, e),
                        i = e[r - 1],
                        a = e[r],
                        o = t[r - 1],
                        s = t[r];
                    return o + C([i, a], n) / x(o, s)
                }

                function D(e, t, n) {
                    if (n >= 100) return e.slice(-1)[0];
                    var r = T(n, t),
                        i = e[r - 1],
                        a = e[r],
                        o = t[r - 1];
                    return w([i, a], (n - o) * x(o, t[r]))
                }

                function O(e, t, n, r) {
                    if (r === 100) return r;
                    var i = T(r, e),
                        a = e[i - 1],
                        o = e[i];
                    return n ? r - a > (o - a) / 2 ? o : a : t[i - 1] ? e[i - 1] + s(r - e[i - 1], t[i - 1]) : r
                }
                var k, A;
                e.PipsMode = void 0, (A = e.PipsMode ||= {}).Range = `range`, A.Steps = `steps`, A.Positions = `positions`, A.Count = `count`, A.Values = `values`, e.PipsType = void 0, (k = e.PipsType ||= {})[k.None = -1] = `None`, k[k.NoValue = 0] = `NoValue`, k[k.LargeValue = 1] = `LargeValue`, k[k.SmallValue = 2] = `SmallValue`;
                var ee = function() {
                        function e(e, t, n) {
                            var r;
                            this.xPct = [], this.xVal = [], this.xSteps = [], this.xNumSteps = [], this.xHighestCompleteStep = [], this.xSteps = [n || !1], this.xNumSteps = [!1], this.snap = t;
                            var i = [];
                            for (Object.keys(e).forEach((function(t) {
                                    i.push([f(e[t]), t])
                                })), i.sort((function(e, t) {
                                    return e[0][0] - t[0][0]
                                })), r = 0; r < i.length; r++) this.handleEntryPoint(i[r][1], i[r][0]);
                            for (this.xNumSteps = this.xSteps.slice(0), r = 0; r < this.xNumSteps.length; r++) this.handleStepPoint(r, this.xNumSteps[r])
                        }
                        return e.prototype.getDistance = function(e) {
                            for (var t = [], n = 0; n < this.xNumSteps.length - 1; n++) t[n] = S(this.xVal, e, n);
                            return t
                        }, e.prototype.getAbsoluteDistance = function(e, t, n) {
                            var r, i = 0;
                            if (e < this.xPct[this.xPct.length - 1])
                                for (; e > this.xPct[i + 1];) i++;
                            else e === this.xPct[this.xPct.length - 1] && (i = this.xPct.length - 2);
                            n || e !== this.xPct[i + 1] || i++, t === null && (t = []);
                            var a = 1,
                                o = t[i],
                                s = 0,
                                c = 0,
                                l = 0,
                                u = 0;
                            for (r = n ? (e - this.xPct[i]) / (this.xPct[i + 1] - this.xPct[i]) : (this.xPct[i + 1] - e) / (this.xPct[i + 1] - this.xPct[i]); o > 0;) s = this.xPct[i + 1 + u] - this.xPct[i + u], t[i + u] * a + 100 - 100 * r > 100 ? (c = s * r, a = (o - 100 * r) / t[i + u], r = 1) : (c = t[i + u] * s / 100 * a, a = 0), n ? (l -= c, this.xPct.length + u >= 1 && u--) : (l += c, this.xPct.length - u >= 1 && u++), o = t[i + u] * a;
                            return e + l
                        }, e.prototype.toStepping = function(e) {
                            return e = E(this.xVal, this.xPct, e)
                        }, e.prototype.fromStepping = function(e) {
                            return D(this.xVal, this.xPct, e)
                        }, e.prototype.getStep = function(e) {
                            return e = O(this.xPct, this.xSteps, this.snap, e)
                        }, e.prototype.getDefaultStep = function(e, t, n) {
                            var r = T(e, this.xPct);
                            return (e === 100 || t && e === this.xPct[r - 1]) && (r = Math.max(r - 1, 1)), (this.xVal[r] - this.xVal[r - 1]) / n
                        }, e.prototype.getNearbySteps = function(e) {
                            var t = T(e, this.xPct);
                            return {
                                stepBefore: {
                                    startValue: this.xVal[t - 2],
                                    step: this.xNumSteps[t - 2],
                                    highestStep: this.xHighestCompleteStep[t - 2]
                                },
                                thisStep: {
                                    startValue: this.xVal[t - 1],
                                    step: this.xNumSteps[t - 1],
                                    highestStep: this.xHighestCompleteStep[t - 1]
                                },
                                stepAfter: {
                                    startValue: this.xVal[t],
                                    step: this.xNumSteps[t],
                                    highestStep: this.xHighestCompleteStep[t]
                                }
                            }
                        }, e.prototype.countStepDecimals = function() {
                            var e = this.xNumSteps.map(p);
                            return Math.max.apply(null, e)
                        }, e.prototype.hasNoSize = function() {
                            return this.xVal[0] === this.xVal[this.xVal.length - 1]
                        }, e.prototype.convert = function(e) {
                            return this.getStep(this.toStepping(e))
                        }, e.prototype.handleEntryPoint = function(e, t) {
                            var n;
                            if (!l(n = e === `min` ? 0 : e === `max` ? 100 : parseFloat(e)) || !l(t[0])) throw Error(`noUiSlider: 'range' value isn't numeric.`);
                            this.xPct.push(n), this.xVal.push(t[0]);
                            var r = Number(t[1]);
                            n ? this.xSteps.push(!isNaN(r) && r) : isNaN(r) || (this.xSteps[0] = r), this.xHighestCompleteStep.push(0)
                        }, e.prototype.handleStepPoint = function(e, t) {
                            if (t) {
                                if (this.xVal[e] !== this.xVal[e + 1]) {
                                    this.xSteps[e] = S([this.xVal[e], this.xVal[e + 1]], t, 0) / x(this.xPct[e], this.xPct[e + 1]);
                                    var n = (this.xVal[e + 1] - this.xVal[e]) / this.xNumSteps[e],
                                        r = Math.ceil(Number(n.toFixed(3)) - 1),
                                        i = this.xVal[e] + this.xNumSteps[e] * r;
                                    this.xHighestCompleteStep[e] = i
                                } else this.xSteps[e] = this.xHighestCompleteStep[e] = this.xVal[e]
                            }
                        }, e
                    }(),
                    j = {
                        to: function(e) {
                            return e === void 0 ? `` : e.toFixed(2)
                        },
                        from: Number
                    },
                    M = {
                        target: `target`,
                        base: `base`,
                        origin: `origin`,
                        handle: `handle`,
                        handleLower: `handle-lower`,
                        handleUpper: `handle-upper`,
                        touchArea: `touch-area`,
                        horizontal: `horizontal`,
                        vertical: `vertical`,
                        background: `background`,
                        connect: `connect`,
                        connects: `connects`,
                        ltr: `ltr`,
                        rtl: `rtl`,
                        textDirectionLtr: `txt-dir-ltr`,
                        textDirectionRtl: `txt-dir-rtl`,
                        draggable: `draggable`,
                        drag: `state-drag`,
                        tap: `state-tap`,
                        active: `active`,
                        tooltip: `tooltip`,
                        pips: `pips`,
                        pipsHorizontal: `pips-horizontal`,
                        pipsVertical: `pips-vertical`,
                        marker: `marker`,
                        markerHorizontal: `marker-horizontal`,
                        markerVertical: `marker-vertical`,
                        markerNormal: `marker-normal`,
                        markerLarge: `marker-large`,
                        markerSub: `marker-sub`,
                        value: `value`,
                        valueHorizontal: `value-horizontal`,
                        valueVertical: `value-vertical`,
                        valueNormal: `value-normal`,
                        valueLarge: `value-large`,
                        valueSub: `value-sub`
                    },
                    te = {
                        tooltips: `.__tooltips`,
                        aria: `.__aria`
                    };

                function N(e, t) {
                    if (!l(t)) throw Error(`noUiSlider: 'step' is not numeric.`);
                    e.singleStep = t
                }

                function ne(e, t) {
                    if (!l(t)) throw Error(`noUiSlider: 'keyboardPageMultiplier' is not numeric.`);
                    e.keyboardPageMultiplier = t
                }

                function re(e, t) {
                    if (!l(t)) throw Error(`noUiSlider: 'keyboardMultiplier' is not numeric.`);
                    e.keyboardMultiplier = t
                }

                function ie(e, t) {
                    if (!l(t)) throw Error(`noUiSlider: 'keyboardDefaultStep' is not numeric.`);
                    e.keyboardDefaultStep = t
                }

                function ae(e, t) {
                    if (typeof t != `object` || Array.isArray(t)) throw Error(`noUiSlider: 'range' is not an object.`);
                    if (t.min === void 0 || t.max === void 0) throw Error(`noUiSlider: Missing 'min' or 'max' in 'range'.`);
                    e.spectrum = new ee(t, e.snap || !1, e.singleStep)
                }

                function oe(e, t) {
                    if (t = f(t), !Array.isArray(t) || !t.length) throw Error(`noUiSlider: 'start' option is incorrect.`);
                    e.handles = t.length, e.start = t
                }

                function se(e, t) {
                    if (typeof t != `boolean`) throw Error(`noUiSlider: 'snap' option must be a boolean.`);
                    e.snap = t
                }

                function ce(e, t) {
                    if (typeof t != `boolean`) throw Error(`noUiSlider: 'animate' option must be a boolean.`);
                    e.animate = t
                }

                function le(e, t) {
                    if (typeof t != `number`) throw Error(`noUiSlider: 'animationDuration' option must be a number.`);
                    e.animationDuration = t
                }

                function ue(e, t) {
                    var n, r = [!1];
                    if (t === `lower` ? t = [!0, !1] : t === `upper` && (t = [!1, !0]), !0 === t || !1 === t) {
                        for (n = 1; n < e.handles; n++) r.push(t);
                        r.push(!1)
                    } else {
                        if (!Array.isArray(t) || !t.length || t.length !== e.handles + 1) throw Error(`noUiSlider: 'connect' option doesn't match handle count.`);
                        r = t
                    }
                    e.connect = r
                }

                function de(e, t) {
                    switch (t) {
                        case `horizontal`:
                            e.ort = 0;
                            break;
                        case `vertical`:
                            e.ort = 1;
                            break;
                        default:
                            throw Error(`noUiSlider: 'orientation' option is invalid.`)
                    }
                }

                function P(e, t) {
                    if (!l(t)) throw Error(`noUiSlider: 'margin' option must be numeric.`);
                    t !== 0 && (e.margin = e.spectrum.getDistance(t))
                }

                function fe(e, t) {
                    if (!l(t)) throw Error(`noUiSlider: 'limit' option must be numeric.`);
                    if (e.limit = e.spectrum.getDistance(t), !e.limit || e.handles < 2) throw Error(`noUiSlider: 'limit' option is only supported on linear sliders with 2 or more handles.`)
                }

                function pe(e, t) {
                    var n;
                    if (!l(t) && !Array.isArray(t) || Array.isArray(t) && t.length !== 2 && !l(t[0]) && !l(t[1])) throw Error(`noUiSlider: 'padding' option must be numeric or array of exactly 2 numbers.`);
                    if (t !== 0) {
                        for (Array.isArray(t) || (t = [t, t]), e.padding = [e.spectrum.getDistance(t[0]), e.spectrum.getDistance(t[1])], n = 0; n < e.spectrum.xNumSteps.length - 1; n++)
                            if (e.padding[0][n] < 0 || e.padding[1][n] < 0) throw Error(`noUiSlider: 'padding' option must be a positive number(s).`);
                        var r = t[0] + t[1],
                            i = e.spectrum.xVal[0];
                        if (r / (e.spectrum.xVal[e.spectrum.xVal.length - 1] - i) > 1) throw Error(`noUiSlider: 'padding' option must not exceed 100% of the range.`)
                    }
                }

                function me(e, t) {
                    switch (t) {
                        case `ltr`:
                            e.dir = 0;
                            break;
                        case `rtl`:
                            e.dir = 1;
                            break;
                        default:
                            throw Error(`noUiSlider: 'direction' option was not recognized.`)
                    }
                }

                function he(e, t) {
                    if (typeof t != `string`) throw Error(`noUiSlider: 'behaviour' must be a string containing options.`);
                    var n = t.indexOf(`tap`) >= 0,
                        r = t.indexOf(`drag`) >= 0,
                        i = t.indexOf(`fixed`) >= 0,
                        a = t.indexOf(`snap`) >= 0,
                        o = t.indexOf(`hover`) >= 0,
                        s = t.indexOf(`unconstrained`) >= 0,
                        c = t.indexOf(`drag-all`) >= 0,
                        l = t.indexOf(`smooth-steps`) >= 0;
                    if (i) {
                        if (e.handles !== 2) throw Error(`noUiSlider: 'fixed' behaviour must be used with 2 handles`);
                        P(e, e.start[1] - e.start[0])
                    }
                    if (s && (e.margin || e.limit)) throw Error(`noUiSlider: 'unconstrained' behaviour cannot be used with margin or limit`);
                    e.events = {
                        tap: n || a,
                        drag: r,
                        dragAll: c,
                        smoothSteps: l,
                        fixed: i,
                        snap: a,
                        hover: o,
                        unconstrained: s
                    }
                }

                function ge(e, t) {
                    if (!1 !== t) {
                        if (!0 === t || n(t)) {
                            e.tooltips = [];
                            for (var r = 0; r < e.handles; r++) e.tooltips.push(t)
                        } else {
                            if ((t = f(t)).length !== e.handles) throw Error(`noUiSlider: must pass a formatter for all handles.`);
                            t.forEach((function(e) {
                                if (typeof e != `boolean` && !n(e)) throw Error(`noUiSlider: 'tooltips' must be passed a formatter or 'false'.`)
                            })), e.tooltips = t
                        }
                    }
                }

                function _e(e, t) {
                    if (t.length !== e.handles) throw Error(`noUiSlider: must pass a attributes for all handles.`);
                    e.handleAttributes = t
                }

                function ve(e, t) {
                    if (!n(t)) throw Error(`noUiSlider: 'ariaFormat' requires 'to' method.`);
                    e.ariaFormat = t
                }

                function ye(e, n) {
                    if (!t(n)) throw Error(`noUiSlider: 'format' requires 'to' and 'from' methods.`);
                    e.format = n
                }

                function be(e, t) {
                    if (typeof t != `boolean`) throw Error(`noUiSlider: 'keyboardSupport' option must be a boolean.`);
                    e.keyboardSupport = t
                }

                function xe(e, t) {
                    e.documentElement = t
                }

                function F(e, t) {
                    if (typeof t != `string` && !1 !== t) throw Error("noUiSlider: 'cssPrefix' must be a string or `false`.");
                    e.cssPrefix = t
                }

                function Se(e, t) {
                    if (typeof t != `object`) throw Error(`noUiSlider: 'cssClasses' must be an object.`);
                    typeof e.cssPrefix == `string` ? (e.cssClasses = {}, Object.keys(t).forEach((function(n) {
                        e.cssClasses[n] = e.cssPrefix + t[n]
                    }))) : e.cssClasses = t
                }

                function Ce(e) {
                    var t = {
                            margin: null,
                            limit: null,
                            padding: null,
                            animate: !0,
                            animationDuration: 300,
                            ariaFormat: j,
                            format: j
                        },
                        n = {
                            step: {
                                r: !1,
                                t: N
                            },
                            keyboardPageMultiplier: {
                                r: !1,
                                t: ne
                            },
                            keyboardMultiplier: {
                                r: !1,
                                t: re
                            },
                            keyboardDefaultStep: {
                                r: !1,
                                t: ie
                            },
                            start: {
                                r: !0,
                                t: oe
                            },
                            connect: {
                                r: !0,
                                t: ue
                            },
                            direction: {
                                r: !0,
                                t: me
                            },
                            snap: {
                                r: !1,
                                t: se
                            },
                            animate: {
                                r: !1,
                                t: ce
                            },
                            animationDuration: {
                                r: !1,
                                t: le
                            },
                            range: {
                                r: !0,
                                t: ae
                            },
                            orientation: {
                                r: !1,
                                t: de
                            },
                            margin: {
                                r: !1,
                                t: P
                            },
                            limit: {
                                r: !1,
                                t: fe
                            },
                            padding: {
                                r: !1,
                                t: pe
                            },
                            behaviour: {
                                r: !0,
                                t: he
                            },
                            ariaFormat: {
                                r: !1,
                                t: ve
                            },
                            format: {
                                r: !1,
                                t: ye
                            },
                            tooltips: {
                                r: !1,
                                t: ge
                            },
                            keyboardSupport: {
                                r: !0,
                                t: be
                            },
                            documentElement: {
                                r: !1,
                                t: xe
                            },
                            cssPrefix: {
                                r: !0,
                                t: F
                            },
                            cssClasses: {
                                r: !0,
                                t: Se
                            },
                            handleAttributes: {
                                r: !1,
                                t: _e
                            }
                        },
                        r = {
                            connect: !1,
                            direction: `ltr`,
                            behaviour: `tap`,
                            orientation: `horizontal`,
                            keyboardSupport: !0,
                            cssPrefix: `noUi-`,
                            cssClasses: M,
                            keyboardPageMultiplier: 5,
                            keyboardMultiplier: 1,
                            keyboardDefaultStep: 10
                        };
                    e.format && !e.ariaFormat && (e.ariaFormat = e.format), Object.keys(n).forEach((function(a) {
                        if (i(e[a]) || r[a] !== void 0) n[a].t(t, i(e[a]) ? e[a] : r[a]);
                        else if (n[a].r) throw Error(`noUiSlider: '` + a + `' is required.`)
                    })), t.pips = e.pips;
                    var a = document.createElement(`div`),
                        o = a.style.msTransform !== void 0;
                    return t.transformRule = a.style.transform === void 0 ? o ? `msTransform` : `webkitTransform` : `transform`, t.style = [
                        [`left`, `top`],
                        [`right`, `bottom`]
                    ][t.dir][t.ort], t
                }

                function we(t, n, s) {
                    var l, p, x, S, C, w = v(),
                        T = b() && y(),
                        E = t,
                        D = n.spectrum,
                        O = [],
                        k = [],
                        A = [],
                        ee = 0,
                        j = {},
                        M = t.ownerDocument,
                        N = n.documentElement || M.documentElement,
                        ne = M.body,
                        re = M.dir === `rtl` || n.ort === 1 ? 0 : 100;

                    function ie(e, t) {
                        var n = M.createElement(`div`);
                        return t && m(n, t), e.appendChild(n), n
                    }

                    function ae(e, t) {
                        var r = ie(e, n.cssClasses.origin),
                            i = ie(r, n.cssClasses.handle);
                        if (ie(i, n.cssClasses.touchArea), i.setAttribute(`data-handle`, String(t)), n.keyboardSupport && (i.setAttribute(`tabindex`, `0`), i.addEventListener(`keydown`, (function(e) {
                                return je(e, t)
                            }))), n.handleAttributes !== void 0) {
                            var a = n.handleAttributes[t];
                            Object.keys(a).forEach((function(e) {
                                i.setAttribute(e, a[e])
                            }))
                        }
                        return i.setAttribute(`role`, `slider`), i.setAttribute(`aria-orientation`, n.ort ? `vertical` : `horizontal`), t === 0 ? m(i, n.cssClasses.handleLower) : t === n.handles - 1 && m(i, n.cssClasses.handleUpper), r
                    }

                    function oe(e, t) {
                        return !!t && ie(e, n.cssClasses.connect)
                    }

                    function se(e, t) {
                        var r = ie(t, n.cssClasses.connects);
                        p = [], (x = []).push(oe(r, e[0]));
                        for (var i = 0; i < n.handles; i++) p.push(ae(t, i)), A[i] = i, x.push(oe(r, e[i + 1]))
                    }

                    function ce(e) {
                        return m(e, n.cssClasses.target), n.dir === 0 ? m(e, n.cssClasses.ltr) : m(e, n.cssClasses.rtl), n.ort === 0 ? m(e, n.cssClasses.horizontal) : m(e, n.cssClasses.vertical), m(e, getComputedStyle(e).direction === `rtl` ? n.cssClasses.textDirectionRtl : n.cssClasses.textDirectionLtr), ie(e, n.cssClasses.base)
                    }

                    function le(e, t) {
                        return !(!n.tooltips || !n.tooltips[t]) && ie(e.firstChild, n.cssClasses.tooltip)
                    }

                    function ue() {
                        return E.hasAttribute(`disabled`)
                    }

                    function de(e) {
                        return p[e].hasAttribute(`disabled`)
                    }

                    function P() {
                        C &&= (Fe(`update` + te.tooltips), C.forEach((function(e) {
                            e && r(e)
                        })), null)
                    }

                    function fe() {
                        P(), C = p.map(le), Ne(`update` + te.tooltips, (function(e, t, r) {
                            if (C && n.tooltips && !1 !== C[t]) {
                                var i = e[t];
                                !0 !== n.tooltips[t] && (i = n.tooltips[t].to(r[t])), C[t].innerHTML = i
                            }
                        }))
                    }

                    function pe() {
                        Fe(`update` + te.aria), Ne(`update` + te.aria, (function(e, t, r, i, a) {
                            A.forEach((function(e) {
                                var t = p[e],
                                    i = Le(k, e, 0, !0, !0, !0),
                                    o = Le(k, e, 100, !0, !0, !0),
                                    s = a[e],
                                    c = String(n.ariaFormat.to(r[e]));
                                i = D.fromStepping(i).toFixed(1), o = D.fromStepping(o).toFixed(1), s = D.fromStepping(s).toFixed(1), t.children[0].setAttribute(`aria-valuemin`, i), t.children[0].setAttribute(`aria-valuemax`, o), t.children[0].setAttribute(`aria-valuenow`, s), t.children[0].setAttribute(`aria-valuetext`, c)
                            }))
                        }))
                    }

                    function me(t) {
                        if (t.mode === e.PipsMode.Range || t.mode === e.PipsMode.Steps) return D.xVal;
                        if (t.mode === e.PipsMode.Count) {
                            if (t.values < 2) throw Error(`noUiSlider: 'values' (>= 2) required for mode 'count'.`);
                            for (var n = t.values - 1, r = 100 / n, i = []; n--;) i[n] = n * r;
                            return i.push(100), he(i, t.stepped)
                        }
                        return t.mode === e.PipsMode.Positions ? he(t.values, t.stepped) : t.mode === e.PipsMode.Values ? t.stepped ? t.values.map((function(e) {
                            return D.fromStepping(D.getStep(D.toStepping(e)))
                        })) : t.values : []
                    }

                    function he(e, t) {
                        return e.map((function(e) {
                            return D.fromStepping(t ? D.getStep(e) : e)
                        }))
                    }

                    function ge(t) {
                        function n(e, t) {
                            return Number((e + t).toFixed(7))
                        }
                        var r = me(t),
                            i = {},
                            a = D.xVal[0],
                            s = D.xVal[D.xVal.length - 1],
                            c = !1,
                            l = !1,
                            u = 0;
                        return (r = o(r.slice().sort((function(e, t) {
                            return e - t
                        }))))[0] !== a && (r.unshift(a), c = !0), r[r.length - 1] !== s && (r.push(s), l = !0), r.forEach((function(a, o) {
                            var s, d, f, p, m, h, g, _, v, y, b = a,
                                x = r[o + 1],
                                S = t.mode === e.PipsMode.Steps;
                            for (S && (s = D.xNumSteps[o]), s ||= x - b, x === void 0 && (x = b), s = Math.max(s, 1e-7), d = b; d <= x; d = n(d, s)) {
                                for (_ = (m = (p = D.toStepping(d)) - u) / (t.density || 1), y = m / (v = Math.round(_)), f = 1; f <= v; f += 1) i[(h = u + f * y).toFixed(5)] = [D.fromStepping(h), 0];
                                g = r.indexOf(d) > -1 ? e.PipsType.LargeValue : S ? e.PipsType.SmallValue : e.PipsType.NoValue, !o && c && d !== x && (g = 0), d === x && l || (i[p.toFixed(5)] = [d, g]), u = p
                            }
                        })), i
                    }

                    function _e(t, r, i) {
                        var a, o, s = M.createElement(`div`),
                            c = ((a = {})[e.PipsType.None] = ``, a[e.PipsType.NoValue] = n.cssClasses.valueNormal, a[e.PipsType.LargeValue] = n.cssClasses.valueLarge, a[e.PipsType.SmallValue] = n.cssClasses.valueSub, a),
                            l = ((o = {})[e.PipsType.None] = ``, o[e.PipsType.NoValue] = n.cssClasses.markerNormal, o[e.PipsType.LargeValue] = n.cssClasses.markerLarge, o[e.PipsType.SmallValue] = n.cssClasses.markerSub, o),
                            u = [n.cssClasses.valueHorizontal, n.cssClasses.valueVertical],
                            d = [n.cssClasses.markerHorizontal, n.cssClasses.markerVertical];

                        function f(e, t) {
                            var r = t === n.cssClasses.value,
                                i = r ? c : l;
                            return t + ` ` + (r ? u : d)[n.ort] + ` ` + i[e]
                        }

                        function p(t, a, o) {
                            if ((o = r ? r(a, o) : o) !== e.PipsType.None) {
                                var c = ie(s, !1);
                                c.className = f(o, n.cssClasses.marker), c.style[n.style] = t + `%`, o > e.PipsType.NoValue && ((c = ie(s, !1)).className = f(o, n.cssClasses.value), c.setAttribute(`data-value`, String(a)), c.style[n.style] = t + `%`, c.innerHTML = String(i.to(a)))
                            }
                        }
                        return m(s, n.cssClasses.pips), m(s, n.ort === 0 ? n.cssClasses.pipsHorizontal : n.cssClasses.pipsVertical), Object.keys(t).forEach((function(e) {
                            p(e, t[e][0], t[e][1])
                        })), s
                    }

                    function ve() {
                        S &&= (r(S), null)
                    }

                    function ye(e) {
                        ve();
                        var t = ge(e),
                            n = e.filter,
                            r = e.format || {
                                to: function(e) {
                                    return String(Math.round(e))
                                }
                            };
                        return S = E.appendChild(_e(t, n, r))
                    }

                    function be() {
                        var e = l.getBoundingClientRect(),
                            t = `offset` + [`Width`, `Height`][n.ort];
                        return n.ort === 0 ? e.width || l[t] : e.height || l[t]
                    }

                    function xe(e, t, r, i) {
                        var a = function(a) {
                                var o = F(a, i.pageOffset, i.target || t);
                                return !!o && !(ue() && !i.doNotReject) && !(g(E, n.cssClasses.tap) && !i.doNotReject) && !(e === w.start && o.buttons !== void 0 && o.buttons > 1) && (!i.hover || !o.buttons) && (T || o.preventDefault(), o.calcPoint = o.points[n.ort], void r(o, i))
                            },
                            o = [];
                        return e.split(` `).forEach((function(e) {
                            t.addEventListener(e, a, !!T && {
                                passive: !0
                            }), o.push([e, a])
                        })), o
                    }

                    function F(e, t, n) {
                        var r = e.type.indexOf(`touch`) === 0,
                            i = e.type.indexOf(`mouse`) === 0,
                            a = e.type.indexOf(`pointer`) === 0,
                            o = 0,
                            s = 0;
                        if (e.type.indexOf(`MSPointer`) === 0 && (a = !0), e.type === `mousedown` && !e.buttons && !e.touches) return !1;
                        if (r) {
                            var c = function(t) {
                                var r = t.target;
                                return r === n || n.contains(r) || e.composed && e.composedPath().shift() === n
                            };
                            if (e.type === `touchstart`) {
                                var l = Array.prototype.filter.call(e.touches, c);
                                if (l.length > 1) return !1;
                                o = l[0].pageX, s = l[0].pageY
                            } else {
                                var u = Array.prototype.find.call(e.changedTouches, c);
                                if (!u) return !1;
                                o = u.pageX, s = u.pageY
                            }
                        }
                        return t ||= _(M), (i || a) && (o = e.clientX + t.x, s = e.clientY + t.y), e.pageOffset = t, e.points = [o, s], e.cursor = i || a, e
                    }

                    function Se(e) {
                        var t = 100 * (e - c(l, n.ort)) / be();
                        return t = d(t), n.dir ? 100 - t : t
                    }

                    function we(e) {
                        var t = 100,
                            n = !1;
                        return p.forEach((function(r, i) {
                            if (!de(i)) {
                                var a = k[i],
                                    o = Math.abs(a - e);
                                (o < t || o <= t && e > a || o === 100 && t === 100) && (n = i, t = o)
                            }
                        })), n
                    }

                    function Te(e, t) {
                        e.type === `mouseout` && e.target.nodeName === `HTML` && e.relatedTarget === null && De(e, t)
                    }

                    function Ee(e, t) {
                        if (navigator.appVersion.indexOf(`MSIE 9`) === -1 && e.buttons === 0 && t.buttonsProperty !== 0) return De(e, t);
                        var r = (n.dir ? -1 : 1) * (e.calcPoint - t.startCalcPoint);
                        ze(r > 0, 100 * r / t.baseSize, t.locations, t.handleNumbers, t.connect)
                    }

                    function De(e, t) {
                        t.handle && (h(t.handle, n.cssClasses.active), --ee), t.listeners.forEach((function(e) {
                            N.removeEventListener(e[0], e[1])
                        })), ee === 0 && (h(E, n.cssClasses.drag), He(), e.cursor && (ne.style.cursor = ``, ne.removeEventListener(`selectstart`, a))), n.events.smoothSteps && (t.handleNumbers.forEach((function(e) {
                            Ue(e, k[e], !0, !0, !1, !1)
                        })), t.handleNumbers.forEach((function(e) {
                            Ie(`update`, e)
                        }))), t.handleNumbers.forEach((function(e) {
                            Ie(`change`, e), Ie(`set`, e), Ie(`end`, e)
                        }))
                    }

                    function Oe(e, t) {
                        if (!t.handleNumbers.some(de)) {
                            var r;
                            t.handleNumbers.length === 1 && (r = p[t.handleNumbers[0]].children[0], ee += 1, m(r, n.cssClasses.active)), e.stopPropagation();
                            var i = [],
                                o = xe(w.move, N, Ee, {
                                    target: e.target,
                                    handle: r,
                                    connect: t.connect,
                                    listeners: i,
                                    startCalcPoint: e.calcPoint,
                                    baseSize: be(),
                                    pageOffset: e.pageOffset,
                                    handleNumbers: t.handleNumbers,
                                    buttonsProperty: e.buttons,
                                    locations: k.slice()
                                }),
                                s = xe(w.end, N, De, {
                                    target: e.target,
                                    handle: r,
                                    listeners: i,
                                    doNotReject: !0,
                                    handleNumbers: t.handleNumbers
                                }),
                                c = xe(`mouseout`, N, Te, {
                                    target: e.target,
                                    handle: r,
                                    listeners: i,
                                    doNotReject: !0,
                                    handleNumbers: t.handleNumbers
                                });
                            i.push.apply(i, o.concat(s, c)), e.cursor && (ne.style.cursor = getComputedStyle(e.target).cursor, p.length > 1 && m(E, n.cssClasses.drag), ne.addEventListener(`selectstart`, a, !1)), t.handleNumbers.forEach((function(e) {
                                Ie(`start`, e)
                            }))
                        }
                    }

                    function ke(e) {
                        e.stopPropagation();
                        var t = Se(e.calcPoint),
                            r = we(t);
                        !1 !== r && (n.events.snap || u(E, n.cssClasses.tap, n.animationDuration), Ue(r, t, !0, !0), He(), Ie(`slide`, r, !0), Ie(`update`, r, !0), n.events.snap ? Oe(e, {
                            handleNumbers: [r]
                        }) : (Ie(`change`, r, !0), Ie(`set`, r, !0)))
                    }

                    function Ae(e) {
                        var t = Se(e.calcPoint),
                            n = D.getStep(t),
                            r = D.fromStepping(n);
                        Object.keys(j).forEach((function(e) {
                            e.split(`.`)[0] === `hover` && j[e].forEach((function(e) {
                                e.call(tt, r)
                            }))
                        }))
                    }

                    function je(e, t) {
                        if (ue() || de(t)) return !1;
                        var r = [`Left`, `Right`],
                            i = [`Down`, `Up`],
                            a = [`PageDown`, `PageUp`],
                            o = [`Home`, `End`];
                        n.dir && !n.ort ? r.reverse() : n.ort && !n.dir && (i.reverse(), a.reverse());
                        var s, c = e.key.replace(`Arrow`, ``),
                            l = c === a[0],
                            u = c === a[1],
                            d = c === i[0] || c === r[0] || l,
                            f = c === i[1] || c === r[1] || u,
                            p = c === o[0],
                            m = c === o[1];
                        if (!(d || f || p || m)) return !0;
                        if (e.preventDefault(), f || d) {
                            var h = +!d,
                                g = Ze(t)[h];
                            if (g === null) return !1;
                            !1 === g && (g = D.getDefaultStep(k[t], d, n.keyboardDefaultStep)), g *= u || l ? n.keyboardPageMultiplier : n.keyboardMultiplier, g = Math.max(g, 1e-7), g *= d ? -1 : 1, s = O[t] + g
                        } else s = m ? n.spectrum.xVal[n.spectrum.xVal.length - 1] : n.spectrum.xVal[0];
                        return Ue(t, D.toStepping(s), !0, !0), Ie(`slide`, t), Ie(`update`, t), Ie(`change`, t), Ie(`set`, t), !1
                    }

                    function Me(e) {
                        e.fixed || p.forEach((function(e, t) {
                            xe(w.start, e.children[0], Oe, {
                                handleNumbers: [t]
                            })
                        })), e.tap && xe(w.start, l, ke, {}), e.hover && xe(w.move, l, Ae, {
                            hover: !0
                        }), e.drag && x.forEach((function(t, r) {
                            if (!1 !== t && r !== 0 && r !== x.length - 1) {
                                var i = p[r - 1],
                                    a = p[r],
                                    o = [t],
                                    s = [i, a],
                                    c = [r - 1, r];
                                m(t, n.cssClasses.draggable), e.fixed && (o.push(i.children[0]), o.push(a.children[0])), e.dragAll && (s = p, c = A), o.forEach((function(e) {
                                    xe(w.start, e, Oe, {
                                        handles: s,
                                        handleNumbers: c,
                                        connect: t
                                    })
                                }))
                            }
                        }))
                    }

                    function Ne(e, t) {
                        j[e] = j[e] || [], j[e].push(t), e.split(`.`)[0] === `update` && p.forEach((function(e, t) {
                            Ie(`update`, t)
                        }))
                    }

                    function Pe(e) {
                        return e === te.aria || e === te.tooltips
                    }

                    function Fe(e) {
                        var t = e && e.split(`.`)[0],
                            n = t ? e.substring(t.length) : e;
                        Object.keys(j).forEach((function(e) {
                            var r = e.split(`.`)[0],
                                i = e.substring(r.length);
                            t && t !== r || n && n !== i || Pe(i) && n !== i || delete j[e]
                        }))
                    }

                    function Ie(e, t, r) {
                        Object.keys(j).forEach((function(i) {
                            e === i.split(`.`)[0] && j[i].forEach((function(e) {
                                e.call(tt, O.map(n.format.to), t, O.slice(), r || !1, k.slice(), tt)
                            }))
                        }))
                    }

                    function Le(e, t, r, i, a, o, s) {
                        var c;
                        return p.length > 1 && !n.events.unconstrained && (i && t > 0 && (c = D.getAbsoluteDistance(e[t - 1], n.margin, !1), r = Math.max(r, c)), a && t < p.length - 1 && (c = D.getAbsoluteDistance(e[t + 1], n.margin, !0), r = Math.min(r, c))), p.length > 1 && n.limit && (i && t > 0 && (c = D.getAbsoluteDistance(e[t - 1], n.limit, !1), r = Math.min(r, c)), a && t < p.length - 1 && (c = D.getAbsoluteDistance(e[t + 1], n.limit, !0), r = Math.max(r, c))), n.padding && (t === 0 && (c = D.getAbsoluteDistance(0, n.padding[0], !1), r = Math.max(r, c)), t === p.length - 1 && (c = D.getAbsoluteDistance(100, n.padding[1], !0), r = Math.min(r, c))), s || (r = D.getStep(r)), !((r = d(r)) === e[t] && !o) && r
                    }

                    function Re(e, t) {
                        var r = n.ort;
                        return (r ? t : e) + `, ` + (r ? e : t)
                    }

                    function ze(e, t, r, i, a) {
                        var o = r.slice(),
                            s = i[0],
                            c = n.events.smoothSteps,
                            l = [!e, e],
                            u = [e, !e];
                        i = i.slice(), e && i.reverse(), i.length > 1 ? i.forEach((function(e, n) {
                            var r = Le(o, e, o[e] + t, l[n], u[n], !1, c);
                            !1 === r ? t = 0 : (t = r - o[e], o[e] = r)
                        })) : l = u = [!0];
                        var d = !1;
                        i.forEach((function(e, n) {
                            d = Ue(e, r[e] + t, l[n], u[n], !1, c) || d
                        })), d && (i.forEach((function(e) {
                            Ie(`update`, e), Ie(`slide`, e)
                        })), a != null && Ie(`drag`, s))
                    }

                    function Be(e, t) {
                        return n.dir ? 100 - e - t : e
                    }

                    function Ve(e, t) {
                        k[e] = t, O[e] = D.fromStepping(t);
                        var r = `translate(` + Re(Be(t, 0) - re + `%`, `0`) + `)`;
                        p[e].style[n.transformRule] = r, We(e), We(e + 1)
                    }

                    function He() {
                        A.forEach((function(e) {
                            var t = k[e] > 50 ? -1 : 1,
                                n = 3 + (p.length + t * e);
                            p[e].style.zIndex = String(n)
                        }))
                    }

                    function Ue(e, t, n, r, i, a) {
                        return i || (t = Le(k, e, t, n, r, !1, a)), !1 !== t && (Ve(e, t), !0)
                    }

                    function We(e) {
                        if (x[e]) {
                            var t = 0,
                                r = 100;
                            e !== 0 && (t = k[e - 1]), e !== x.length - 1 && (r = k[e]);
                            var i = r - t,
                                a = `translate(` + Re(Be(t, i) + `%`, `0`) + `)`,
                                o = `scale(` + Re(i / 100, `1`) + `)`;
                            x[e].style[n.transformRule] = a + ` ` + o
                        }
                    }

                    function Ge(e, t) {
                        return e === null || !1 === e || e === void 0 ? k[t] : (typeof e == `number` && (e = String(e)), !1 !== (e = n.format.from(e)) && (e = D.toStepping(e)), !1 === e || isNaN(e) ? k[t] : e)
                    }

                    function Ke(e, t, r) {
                        var i = f(e),
                            a = k[0] === void 0;
                        t = t === void 0 || t, n.animate && !a && u(E, n.cssClasses.tap, n.animationDuration), A.forEach((function(e) {
                            Ue(e, Ge(i[e], e), !0, !1, r)
                        }));
                        var o = A.length === 1 ? 0 : 1;
                        if (a && D.hasNoSize() && (r = !0, k[0] = 0, A.length > 1)) {
                            var s = 100 / (A.length - 1);
                            A.forEach((function(e) {
                                k[e] = e * s
                            }))
                        }
                        for (; o < A.length; ++o) A.forEach((function(e) {
                            Ue(e, k[e], !0, !0, r)
                        }));
                        He(), A.forEach((function(e) {
                            Ie(`update`, e), i[e] !== null && t && Ie(`set`, e)
                        }))
                    }

                    function qe(e) {
                        Ke(n.start, e)
                    }

                    function Je(e, t, n, r) {
                        if (!((e = Number(e)) >= 0 && e < A.length)) throw Error(`noUiSlider: invalid handle number, got: ` + e);
                        Ue(e, Ge(t, e), !0, !0, r), Ie(`update`, e), n && Ie(`set`, e)
                    }

                    function Ye(e) {
                        if (e === void 0 && (e = !1), e) return O.length === 1 ? O[0] : O.slice(0);
                        var t = O.map(n.format.to);
                        return t.length === 1 ? t[0] : t
                    }

                    function Xe() {
                        for (Fe(te.aria), Fe(te.tooltips), Object.keys(n.cssClasses).forEach((function(e) {
                                h(E, n.cssClasses[e])
                            })); E.firstChild;) E.removeChild(E.firstChild);
                        delete E.noUiSlider
                    }

                    function Ze(e) {
                        var t = k[e],
                            r = D.getNearbySteps(t),
                            i = O[e],
                            a = r.thisStep.step,
                            o = null;
                        if (n.snap) return [i - r.stepBefore.startValue || null, r.stepAfter.startValue - i || null];
                        !1 !== a && i + a > r.stepAfter.startValue && (a = r.stepAfter.startValue - i), o = i > r.thisStep.startValue ? r.thisStep.step : !1 !== r.stepBefore.step && i - r.stepBefore.highestStep, t === 100 ? a = null : t === 0 && (o = null);
                        var s = D.countStepDecimals();
                        return a !== null && !1 !== a && (a = Number(a.toFixed(s))), o !== null && !1 !== o && (o = Number(o.toFixed(s))), [o, a]
                    }

                    function Qe() {
                        return A.map(Ze)
                    }

                    function $e(e, t) {
                        var r = Ye(),
                            a = [`margin`, `limit`, `padding`, `range`, `animate`, `snap`, `step`, `format`, `pips`, `tooltips`];
                        a.forEach((function(t) {
                            e[t] !== void 0 && (s[t] = e[t])
                        }));
                        var o = Ce(s);
                        a.forEach((function(t) {
                            e[t] !== void 0 && (n[t] = o[t])
                        })), D = o.spectrum, n.margin = o.margin, n.limit = o.limit, n.padding = o.padding, n.pips ? ye(n.pips) : ve(), n.tooltips ? fe() : P(), k = [], Ke(i(e.start) ? e.start : r, t)
                    }

                    function et() {
                        l = ce(E), se(n.connect, l), Me(n.events), Ke(n.start), n.pips && ye(n.pips), n.tooltips && fe(), pe()
                    }
                    et();
                    var tt = {
                        destroy: Xe,
                        steps: Qe,
                        on: Ne,
                        off: Fe,
                        get: Ye,
                        set: Ke,
                        setHandle: Je,
                        reset: qe,
                        __moveHandles: function(e, t, n) {
                            ze(e, t, k, n)
                        },
                        options: s,
                        updateOptions: $e,
                        target: E,
                        removePips: ve,
                        removeTooltips: P,
                        getPositions: function() {
                            return k.slice()
                        },
                        getTooltips: function() {
                            return C
                        },
                        getOrigins: function() {
                            return p
                        },
                        pips: ye
                    };
                    return tt
                }

                function Te(e, t) {
                    if (!e || !e.nodeName) throw Error(`noUiSlider: create requires a single element, got: ` + e);
                    if (e.noUiSlider) throw Error(`noUiSlider: Slider was already initialized.`);
                    var n = we(e, Ce(t), t);
                    return e.noUiSlider = n, n
                }
                var Ee = {
                    __spectrum: ee,
                    cssClasses: M,
                    create: Te
                };
                e.create = Te, e.cssClasses = M, e.default = Ee, Object.defineProperty(e, "__esModule", {
                    value: !0
                })
            })(t)
        })));

    function Om(e, t) {
        if (!Array.isArray(e) || !Array.isArray(t)) return !1;
        let n = t.slice().sort();
        return e.length === t.length && e.slice().sort().every((function(e, t) {
            return e === n[t]
        }))
    }
    var km = {
        name: `Slider`,
        emits: [`input`, `update:modelValue`, `start`, `slide`, `drag`, `update`, `change`, `set`, `end`],
        props: {
            value: {
                validator: function(e) {
                    return e => typeof e == `number` || e instanceof Array || e == null || !1 === e
                },
                required: !1
            },
            modelValue: {
                validator: function(e) {
                    return e => typeof e == `number` || e instanceof Array || e == null || !1 === e
                },
                required: !1
            },
            id: {
                type: [String, Number],
                required: !1
            },
            disabled: {
                type: Boolean,
                required: !1,
                default: !1
            },
            min: {
                type: Number,
                required: !1,
                default: 0
            },
            max: {
                type: Number,
                required: !1,
                default: 100
            },
            step: {
                type: Number,
                required: !1,
                default: 1
            },
            orientation: {
                type: String,
                required: !1,
                default: `horizontal`
            },
            direction: {
                type: String,
                required: !1,
                default: `ltr`
            },
            tooltips: {
                type: Boolean,
                required: !1,
                default: !0
            },
            options: {
                type: Object,
                required: !1,
                default: () => ({})
            },
            merge: {
                type: Number,
                required: !1,
                default: -1
            },
            format: {
                type: [Object, Function, Boolean],
                required: !1,
                default: null
            },
            classes: {
                type: Object,
                required: !1,
                default: () => ({})
            },
            showTooltip: {
                type: String,
                required: !1,
                default: `always`
            },
            tooltipPosition: {
                type: String,
                required: !1,
                default: null
            },
            lazy: {
                type: Boolean,
                required: !1,
                default: !0
            },
            ariaLabelledby: {
                type: String,
                required: !1,
                default: void 0
            },
            aria: {
                required: !1,
                type: Object,
                default: () => ({})
            }
        },
        setup(e, t) {
            let n = function(e, t, n) {
                    let {
                        value: r,
                        modelValue: i,
                        min: a
                    } = on(e), o = i && i.value !== void 0 ? i : r, s = L(o.value);
                    if (Cm(o.value) && (o = L(a.value)), Array.isArray(o.value) && o.value.length == 0) throw Error(`Slider v-model must not be an empty array`);
                    return {
                        value: o,
                        initialValue: s
                    }
                }(e),
                r = function(e, t, n) {
                    let {
                        classes: r,
                        showTooltip: i,
                        tooltipPosition: a,
                        orientation: o
                    } = on(e), s = q((() => ({
                        target: `slider-target`,
                        focused: `slider-focused`,
                        tooltipFocus: `slider-tooltip-focus`,
                        tooltipDrag: `slider-tooltip-drag`,
                        ltr: `slider-ltr`,
                        rtl: `slider-rtl`,
                        horizontal: `slider-horizontal`,
                        vertical: `slider-vertical`,
                        textDirectionRtl: `slider-txt-dir-rtl`,
                        textDirectionLtr: `slider-txt-dir-ltr`,
                        base: `slider-base`,
                        connects: `slider-connects`,
                        connect: `slider-connect`,
                        origin: `slider-origin`,
                        handle: `slider-handle`,
                        handleLower: `slider-handle-lower`,
                        handleUpper: `slider-handle-upper`,
                        touchArea: `slider-touch-area`,
                        tooltip: `slider-tooltip`,
                        tooltipTop: `slider-tooltip-top`,
                        tooltipBottom: `slider-tooltip-bottom`,
                        tooltipLeft: `slider-tooltip-left`,
                        tooltipRight: `slider-tooltip-right`,
                        tooltipHidden: `slider-tooltip-hidden`,
                        active: `slider-active`,
                        draggable: `slider-draggable`,
                        tap: `slider-state-tap`,
                        drag: `slider-state-drag`,
                        pips: `slider-pips`,
                        pipsHorizontal: `slider-pips-horizontal`,
                        pipsVertical: `slider-pips-vertical`,
                        marker: `slider-marker`,
                        markerHorizontal: `slider-marker-horizontal`,
                        markerVertical: `slider-marker-vertical`,
                        markerNormal: `slider-marker-normal`,
                        markerLarge: `slider-marker-large`,
                        markerSub: `slider-marker-sub`,
                        value: `slider-value`,
                        valueHorizontal: `slider-value-horizontal`,
                        valueVertical: `slider-value-vertical`,
                        valueNormal: `slider-value-normal`,
                        valueLarge: `slider-value-large`,
                        valueSub: `slider-value-sub`,
                        ...r.value
                    })));
                    return {
                        classList: q((() => {
                            let e = {
                                ...s.value
                            };
                            return Object.keys(e).forEach((t => {
                                e[t] = Array.isArray(e[t]) ? e[t].filter((e => e !== null)).join(` `) : e[t]
                            })), i.value !== `always` && (e.target += ` ${i.value===`drag`?e.tooltipDrag:e.tooltipFocus}`), o.value === `horizontal` && (e.tooltip += a.value === `bottom` ? ` ${e.tooltipBottom}` : ` ${e.tooltipTop}`), o.value === `vertical` && (e.tooltip += a.value === `right` ? ` ${e.tooltipRight}` : ` ${e.tooltipLeft}`), e
                        }))
                    }
                }(e),
                i = function(e, t, n) {
                    let {
                        format: r,
                        step: i
                    } = on(e), a = n.value, o = n.classList, s = q((() => r && r.value ? typeof r.value == `function` ? {
                        to: r.value
                    } : Em({
                        ...r.value
                    }) : Em({
                        decimals: i.value >= 0 ? 0 : 2
                    })));
                    return {
                        tooltipFormat: s,
                        tooltipsFormat: q((() => Array.isArray(a.value) ? a.value.map((e => s.value)) : s.value)),
                        tooltipsMerge: (e, t, n) => {
                            var r = getComputedStyle(e).direction === `rtl`,
                                i = e.noUiSlider.options.direction === `rtl`,
                                a = e.noUiSlider.options.orientation === `vertical`,
                                c = e.noUiSlider.getTooltips(),
                                l = e.noUiSlider.getOrigins();
                            c.forEach((function(e, t) {
                                e && l[t].appendChild(e)
                            })), e.noUiSlider.on(`update`, (function(e, l, u, d, f) {
                                var p = [
                                        []
                                    ],
                                    m = [
                                        []
                                    ],
                                    h = [
                                        []
                                    ],
                                    g = 0;
                                c[0] && (p[0][0] = 0, m[0][0] = f[0], h[0][0] = s.value.to(parseFloat(e[0])));
                                for (var _ = 1; _ < e.length; _++)(!c[_] || e[_] - e[_ - 1] > t) && (p[++g] = [], h[g] = [], m[g] = []), c[_] && (p[g].push(_), h[g].push(s.value.to(parseFloat(e[_]))), m[g].push(f[_]));
                                p.forEach((function(e, t) {
                                    for (var s = e.length, l = 0; l < s; l++) {
                                        var u = e[l];
                                        if (l === s - 1) {
                                            var d = 0;
                                            m[t].forEach((function(e) {
                                                d += 1e3 - e
                                            }));
                                            var f = a ? `bottom` : `right`,
                                                p = i ? 0 : s - 1,
                                                g = 1e3 - m[t][p];
                                            d = (r && !a ? 100 : 0) + d / s - g, c[u].innerHTML = h[t].join(n), c[u].style.display = `block`, c[u].style[f] = d + `%`, o.value.tooltipHidden.split(` `).forEach((e => {
                                                c[u].classList.contains(e) && c[u].classList.remove(e)
                                            }))
                                        } else c[u].style.display = `none`, o.value.tooltipHidden.split(` `).forEach((e => {
                                            c[u].classList.add(e)
                                        }))
                                    }
                                }))
                            }))
                        }
                    }
                }(e, 0, {
                    value: n.value,
                    classList: r.classList
                }),
                a = function(e, t, n) {
                    let {
                        orientation: r,
                        direction: i,
                        tooltips: a,
                        step: o,
                        min: s,
                        max: c,
                        merge: l,
                        id: u,
                        disabled: d,
                        options: f,
                        classes: p,
                        format: m,
                        lazy: h,
                        ariaLabelledby: g,
                        aria: _
                    } = on(e), v = n.value, y = n.initialValue, b = n.tooltipsFormat, x = n.tooltipsMerge, S = n.tooltipFormat, C = n.classList, w = L(null), T = L(null), E = L(!1), D = q((() => {
                        let e = {
                            cssPrefix: ``,
                            cssClasses: C.value,
                            orientation: r.value,
                            direction: i.value,
                            tooltips: !!a.value && b.value,
                            connect: `lower`,
                            start: Cm(v.value) ? s.value : v.value,
                            range: {
                                min: s.value,
                                max: c.value
                            }
                        };
                        return o.value > 0 && (e.step = o.value), Array.isArray(v.value) && (e.connect = !0), (g && g.value || _ && Object.keys(_.value).length) && (e.handleAttributes = (Array.isArray(v.value) ? v.value : [v.value]).map((e => Object.assign({}, _.value, g && g.value ? {
                            "aria-labelledby": g.value
                        } : {})))), m.value && (e.ariaFormat = S.value), e
                    })), O = q((() => {
                        let e = {
                            id: u && u.value ? u.value : void 0
                        };
                        return d.value && (e.disabled = !0), e
                    })), k = q((() => Array.isArray(v.value))), A = () => {
                        let e = T.value.get();
                        return Array.isArray(e) ? e.map((e => parseFloat(e))) : parseFloat(e)
                    }, ee = function(e) {
                        let t = !(arguments.length > 1 && arguments[1] !== void 0) || arguments[1];
                        T.value.set(e, t)
                    }, j = e => {
                        t.emit(`input`, e), t.emit(`update:modelValue`, e), t.emit(`update`, e)
                    }, M = () => {
                        T.value = Dm.create(w.value, Object.assign({}, D.value, f.value)), a.value && k.value && l.value >= 0 && x(w.value, l.value, ` - `), T.value.on(`set`, (() => {
                            let e = A();
                            t.emit(`change`, e), t.emit(`set`, e), h.value && j(e)
                        })), T.value.on(`update`, (() => {
                            if (!E.value) return;
                            let e = A();
                            k.value && Om(v.value, e) || !k.value && v.value == e ? t.emit(`update`, e) : h.value || j(e)
                        })), T.value.on(`start`, (() => {
                            t.emit(`start`, A())
                        })), T.value.on(`end`, (() => {
                            t.emit(`end`, A())
                        })), T.value.on(`slide`, (() => {
                            t.emit(`slide`, A())
                        })), T.value.on(`drag`, (() => {
                            t.emit(`drag`, A())
                        })), w.value.querySelectorAll(`[data-handle]`).forEach((e => {
                            e.onblur = () => {
                                w.value && C.value.focused.split(` `).forEach((e => {
                                    w.value.classList.remove(e)
                                }))
                            }, e.onfocus = () => {
                                C.value.focused.split(` `).forEach((e => {
                                    w.value.classList.add(e)
                                }))
                            }
                        })), E.value = !0
                    }, te = () => {
                        T.value.off(), T.value.destroy(), T.value = null
                    }, N = (e, t) => {
                        E.value = !1, te(), M()
                    };
                    return Ir(M), Br(te), z(k, N, {
                        immediate: !1
                    }), z(s, N, {
                        immediate: !1
                    }), z(c, N, {
                        immediate: !1
                    }), z(o, N, {
                        immediate: !1
                    }), z(r, N, {
                        immediate: !1
                    }), z(i, N, {
                        immediate: !1
                    }), z(a, N, {
                        immediate: !1
                    }), z(l, N, {
                        immediate: !1
                    }), z(m, N, {
                        immediate: !1,
                        deep: !0
                    }), z(f, N, {
                        immediate: !1,
                        deep: !0
                    }), z(p, N, {
                        immediate: !1,
                        deep: !0
                    }), z(v, ((e, t) => {
                        t && (typeof t == `object` && typeof e == `object` && e && Object.keys(t) > Object.keys(e) || typeof t == `object` && typeof e != `object` || Cm(e)) && N()
                    }), {
                        immediate: !1
                    }), z(v, (e => {
                        if (Cm(e)) return void ee(s.value, !1);
                        let t = A();
                        k.value && !Array.isArray(t) && (t = [t]), (k.value && !Om(e, t) || !k.value && e != t) && ee(e, !1)
                    }), {
                        deep: !0
                    }), {
                        slider: w,
                        slider$: T,
                        isRange: k,
                        sliderProps: O,
                        init: M,
                        destroy: te,
                        refresh: N,
                        update: ee,
                        reset: () => {
                            j(y.value)
                        }
                    }
                }(e, t, {
                    value: n.value,
                    initialValue: n.initialValue,
                    tooltipFormat: i.tooltipFormat,
                    tooltipsFormat: i.tooltipsFormat,
                    tooltipsMerge: i.tooltipsMerge,
                    classList: r.classList
                });
            return {
                ...r,
                ...i,
                ...a
            }
        }
    };
    km.render = function(e, t, n, r, i, a) {
        return V(), H(`div`, Na(e.sliderProps, {
            ref: `slider`
        }), null, 16)
    }, km.__file = `src/Slider.vue`;
    var Am = {
            class: `k-flex k-flex-col k-gap-[20px] k-items-start k-justify-between`
        },
        jm = {
            class: `k-w-full k-flex k-justify-center k-items-center k-flex-col k-gap-[10px]`
        },
        Mm = xr({
            __name: `SpeedSlider`,
            props: {
                target: String,
                speed: Array,
                advice1: String,
                advice2: String
            },
            emits: [`update:speed`],
            setup(e, {
                emit: t
            }) {
                let n = e,
                    r = t,
                    i = q(() => n.target == `Tinder`),
                    a = q(() => n.target == `Tokare`),
                    o = q({
                        get: () => n.speed,
                        set: e => r(`update:speed`, e)
                    }),
                    s = L([d(o.value[0]), d(o.value[1])]);
                Qn(() => {
                    s.value = [d(o.value[0]), d(o.value[1])]
                });

                function c([e, t]) {
                    let n = u(e),
                        i = u(t);
                    console.log(n, i), r(`update:speed`, [n, i])
                }
                let l = e => `${u(parseFloat(e)).toFixed(1)??``}秒`;

                function u(e) {
                    return i.value ? .5 + e * 4.5 : e <= .5 ? .5 + e * 4.5 / .5 : 5 + (e - .5) * 25 / .5
                }

                function d(e) {
                    return i.value ? (e - .5) / 4.5 : e <= 5 ? (e - .5) * .5 / 4.5 : .5 + (e - 5) * .5 / 25
                }
                return (t, n) => (V(), H(`div`, Am, [n[0] ||= U(`div`, {
                    class: `k-cursor-pointer k-text-[13px] k-text-[#33415c]`
                }, ` 最小速度~最大速度を指定する `, -1), U(`div`, jm, [U(`div`, {
                    class: P(`k-pt-[30px] ${a.value?`k-w-[85%]`:`k-w-[94%]`}`)
                }, [W(R(km), {
                    name: `slider`,
                    min: 0,
                    max: 1,
                    step: .01,
                    merge: .1,
                    value: s.value,
                    onInput: c,
                    format: l
                }, null, 8, [`value`])], 2), U(`div`, {
                    class: P(`${a.value?`k-w-[85%]`:`k-w-[94%]`} fmfm-advice k-text-left`)
                }, F(e.advice1), 3), U(`div`, {
                    class: P(`${a.value?`k-w-[85%]`:`k-w-[94%]`} fmfm-advice k-text-left`)
                }, F(e.advice2), 3)])]))
            }
        }),
        Nm = {
            class: `k-flex k-flex-row k-gap-[20px] k-items-center k-justify-between`
        },
        Pm = {
            class: `k-flex k-flex-row k-gap-[8px] k-items-center`
        },
        Fm = [`id`],
        Im = [`for`],
        Lm = {
            class: `k-w-1/3 k-px-[6px] k-shrink-0`
        },
        Rm = {
            class: `fmfm-advice k-ml-[24px] k-mt-[6px]`
        },
        zm = xr({
            __name: `CheckBoxAndSlider`,
            props: {
                title: String,
                id: String,
                advice1: String,
                advice2: String,
                checked: Boolean,
                sliderValue: Number,
                sliderMin: Number,
                sliderMax: Number,
                sliderStep: Number,
                unit: String
            },
            emits: [`update:checked`, `update:sliderValue`],
            setup(e, {
                emit: t
            }) {
                let n = e,
                    r = e => `${parseFloat(e.toFixed(1))}${n?.unit??`人`}`,
                    i = t,
                    a = q({
                        get: () => n.checked,
                        set: e => i(`update:checked`, e)
                    }),
                    o = q({
                        get: () => n.sliderValue,
                        set: e => i(`update:sliderValue`, e)
                    });
                return (t, n) => (V(), H(`div`, null, [U(`div`, Nm, [U(`div`, Pm, [Gn(U(`input`, {
                    class: `k-rounded-[4px] k-p-0 k-m-0`,
                    type: `checkbox`,
                    "onUpdate:modelValue": n[0] ||= e => a.value = e,
                    id: e.id
                }, null, 8, Fm), [
                    [$o, a.value]
                ]), U(`label`, {
                    class: `inline-block hover:cursor-pointer k-text-gray-500 !k-text-[12px]`,
                    for: e.id
                }, F(e.title), 9, Im)]), U(`div`, Lm, [W(R(km), {
                    name: `slider`,
                    min: e.sliderMin,
                    max: e.sliderMax,
                    step: e.sliderStep,
                    disabled: !a.value,
                    modelValue: o.value,
                    "onUpdate:modelValue": n[1] ||= e => o.value = e,
                    format: r
                }, null, 8, [`min`, `max`, `step`, `disabled`, `modelValue`])])]), U(`div`, Rm, [G(F(e.advice1) + ` `, 1), e.advice2 ? (V(), H(B, {
                    key: 0
                }, [n[2] ||= U(`br`, null, null, -1), G(F(e.advice2), 1)], 64)) : K(``, !0)])]))
            }
        }),
        Bm = {
            class: `k-flex k-flex-row k-gap-[20px] k-items-center k-justify-between`
        },
        Vm = {
            class: `k-flex k-flex-row k-gap-[8px] k-items-center`
        },
        Hm = [`id`],
        Um = [`for`],
        Wm = {
            class: `fmfm-advice k-ml-[24px] k-mt-[6px]`
        },
        Gm = xr({
            __name: `CheckBox`,
            props: {
                title: String,
                id: String,
                advice1: String,
                checked: Boolean
            },
            emits: [`update:checked`],
            setup(e, {
                emit: t
            }) {
                let n = e,
                    r = t,
                    i = q({
                        get: () => n.checked,
                        set: e => r(`update:checked`, e)
                    }),
                    a = () => {
                        r(`update:checked`, i.value)
                    };
                return (t, n) => (V(), H(`div`, null, [U(`div`, Bm, [U(`div`, Vm, [Gn(U(`input`, {
                    class: `k-rounded-[4px] k-p-0 k-m-0`,
                    type: `checkbox`,
                    "onUpdate:modelValue": n[0] ||= e => i.value = e,
                    id: e.id,
                    onChange: a
                }, null, 40, Hm), [
                    [$o, i.value]
                ]), U(`label`, {
                    class: `inline-block hover:cursor-pointer k-text-gray-500 !k-text-[12px]`,
                    for: e.id
                }, F(e.title), 9, Um)])]), U(`div`, Wm, F(e.advice1), 1)]))
            }
        }),
        Km = {
            class: `fmfm-upsell`
        },
        qm = {
            class: `fmfm-upsell__body`
        },
        Jm = {
            class: `fmfm-upsell__feats`
        },
        Ym = [`disabled`],
        Xm = {
            class: `fmfm-setting__head`
        },
        Zm = {
            ref: `scrollAreaEl`,
            class: `fmfm-setting__body k-overflow-y-scroll k-overflow-x-hidden k-w-full k-flex k-flex-col`
        },
        Qm = {
            class: `setting-block`
        },
        $m = {
            class: `setting-title`
        },
        eh = {
            class: `setting-block`
        },
        th = {
            key: 0,
            class: `setting-block`
        },
        nh = {
            class: `k-flex k-flex-col k-gap-[20px]`
        },
        rh = {
            key: 1,
            class: `setting-block`
        },
        ih = {
            class: `k-flex k-flex-col k-gap-4`
        },
        ah = [`disabled`],
        oh = {
            class: `setting-block`
        },
        sh = {
            key: 0,
            class: `setting-title`
        },
        ch = {
            key: 1,
            class: `setting-title`
        },
        lh = {
            key: 2,
            class: `k-flex k-flex-col k-gap-4`
        },
        uh = {
            key: 3,
            class: `k-flex k-flex-col k-gap-4`
        },
        dh = {
            key: 4,
            class: `k-flex k-flex-col k-gap-4`
        },
        fh = {
            key: 5,
            class: `k-flex k-flex-col k-gap-4`
        },
        ph = {
            key: 2,
            class: `setting-block`
        },
        mh = {
            class: `k-flex k-flex-col k-gap-4`
        },
        hh = {
            class: `fmfm-setting__save`
        },
        gh = hp(xr({
            __name: `Setting`,
            props: {
                visible: {
                    type: Boolean
                },
                fmfmTarget: {}
            },
            emits: [`close`],
            setup(e, {
                emit: t
            }) {
                let n = xm(),
                    {
                        setting: r
                    } = J(n),
                    {
                        setLocalStorage: i,
                        getLocalStorage: a
                    } = Kp(),
                    {
                        user: o,
                        billingBusy: s
                    } = J(Np()),
                    c = L(null),
                    {
                        width: l,
                        height: u
                    } = bm(),
                    {
                        width: d,
                        height: f
                    } = ym(c),
                    p = L(!1);
                Ir(async () => {
                    p.value = !!await a(`mozaic`)
                });
                let m = async e => {
                    await a(`mozaic`) != e && i({
                        mozaic: e
                    })
                }, h = q(() => Sm(o.value)), g = q(() => {
                    let e = (u.value - (f.value + 20)) / 2;
                    return e > 0 ? e : 0
                }), _ = q(() => (l.value - d.value - 20) / 2), v = () => window.location.href, y = () => /pairs.lv\/mytag/.test(v()), b = L(!1), x = e, S = q(() => ({
                    Pairs: `ペアーズ`,
                    With: `With`,
                    Tinder: `Tinder`,
                    Tokare: `東カレデート`
                })[x.fmfmTarget]), C = q({
                    get: () => [r.value[x.fmfmTarget].fmfmSpeed?.min ?? .8, r.value[x.fmfmTarget].fmfmSpeed?.max ?? 1.2],
                    set: e => {
                        n.updateSpeed(x.fmfmTarget, e[0], e[1])
                    }
                }), w = q(() => x.fmfmTarget == `Tinder` ? `スワイプ` : `足あと`), T = q(() => r.value[x.fmfmTarget].autoMessage), E = q(() => `足あとのスピードを最小速度〜最大速度の範囲でランダムにばらつかせます。${n.recommendSetting[x.fmfmTarget].fmfmSpeed?.min??.5}秒 ~ ${n.recommendSetting[x.fmfmTarget].fmfmSpeed?.max??2}秒を推奨設定としています。通信環境に応じてご調整ください。足あとをつける時に女性のプロフィール文章がしっかり画面に表示されていれば問題ありません。`), D = q(() => `人数を指定して動作させたい場合に設定してください。1日あたり${n.recommendSetting[x.fmfmTarget].fmfmStopRule.countLimit}人を超えない範囲で毎日継続して足あとをつけることを推奨しています。`), O = q(() => x.fmfmTarget == `Tinder` ? [{
                    icon: `⏱`,
                    label: `スワイプ速度`
                }, {
                    icon: `⏹`,
                    label: `止める条件`
                }, {
                    icon: `💬`,
                    label: `自動メッセージ`
                }] : x.fmfmTarget == `Tokare` ? [{
                    icon: `⏱`,
                    label: `足あと速度`
                }, {
                    icon: `⏹`,
                    label: `止める条件`
                }, {
                    icon: `♡`,
                    label: `自動いいね`
                }] : [{
                    icon: `⏱`,
                    label: `足あと速度`
                }, {
                    icon: `⏹`,
                    label: `止める条件`
                }, {
                    icon: `↻`,
                    label: `定期リロード`
                }]), k = q(() => x.fmfmTarget == `Tinder` && r.value.Tinder.tinderSwipeRule != null), A = q(() => x.fmfmTarget == `Tokare` && r.value.Tokare.tokareFmfmRule != null), ee = t, j = () => document.documentElement.hasAttribute(`data-fmfm-setting-tour`);
                z(() => x.visible, e => {
                    e && (Ap(`setting_open`, {
                        vip: !!o.value?.isVIP,
                        tour: j()
                    }, x.fmfmTarget), !o.value?.isVIP && !j() && Ap(`upsell_view`, {
                        source: `setting_upsell`
                    }, x.fmfmTarget))
                });
                let M = async () => {
                    if (b.value = !0, n.save(x.fmfmTarget), o.value?.isVIP) {
                        let e = r.value[x.fmfmTarget];
                        Ap(`setting_save`, {
                            speedMin: e.fmfmSpeed?.min,
                            speedMax: e.fmfmSpeed?.max,
                            stop: e.fmfmStopRule?.stopWhenOverCount,
                            stopCount: e.fmfmStopRule?.countLimit,
                            reload: e.pairsFmfmRule?.reload.enable ?? e.withFmfmRule?.reload.enable,
                            reloadCount: e.pairsFmfmRule?.reload.count ?? e.withFmfmRule?.reload.count,
                            autoLike: e.tokareFmfmRule?.autoLike
                        }, x.fmfmTarget)
                    }
                    await Q(360), b.value = !1, ee(`close`)
                };
                return (e, t) => (V(), H(B, null, [x.visible ? (V(), H(`div`, {
                    key: 0,
                    class: `fmfm-setting-backdrop k-fixed k-w-full k-h-full k-z-[20001]`,
                    onClick: M
                })) : K(``, !0), x.visible && !R(o)?.isVIP ? (V(), H(`div`, {
                    key: 1,
                    class: `fmfm-upsell-backdrop k-fixed k-w-full k-h-full k-z-[20003] k-flex k-justify-center`,
                    onClick: as(M, [`self`])
                }, [U(`div`, Km, [U(`div`, {
                    class: `fmfm-upsell__hero`
                }, [U(`button`, {
                    class: `fmfm-upsell__close`,
                    title: `閉じる`,
                    onClick: M
                }, `×`), t[16] ||= U(`span`, {
                    class: `fmfm-upsell__crown`
                }, `👑`, -1)]), U(`div`, qm, [t[17] ||= U(`h3`, {
                    class: `fmfm-upsell__title`
                }, `有料プランへのアップグレードが必要です`, -1), t[18] ||= U(`p`, {
                    class: `fmfm-upsell__text`
                }, ` これは、有料プランでのみ使用可能な設定画面です。アプリの裏側を知り尽くしたふむふむ君が、あなたの効率的なマッチングをサポートします。 `, -1), U(`ul`, Jm, [(V(!0), H(B, null, Xr(O.value, e => (V(), H(`li`, {
                    key: e.label
                }, [U(`span`, null, F(e.icon), 1), G(F(e.label), 1)]))), 128))]), U(`button`, {
                    class: `fmfm-upsell__cta`,
                    disabled: R(s),
                    onClick: t[0] ||= e => R(Fp)(`setting_upsell`)
                }, F(R(s) ? `決済ページを準備中...` : `有料プランに申し込む`), 9, Ym), t[19] ||= U(`p`, {
                    class: `fmfm-upsell__note`
                }, `初回のみ 7日間無料でお試しいただけます`, -1)])])])) : K(``, !0), x.visible ? (V(), H(`div`, {
                    key: 2,
                    ref_key: `el`,
                    ref: c,
                    class: `fmfm-setting k-select-none k-fixed k-max-w-[640px] k-w-[80%] k-z-[20002] k-max-h-[100%] k-flex k-flex-col`,
                    style: se(`margin-top:${g.value}px; margin-left:${_.value}px`)
                }, [U(`div`, Xm, [t[20] ||= U(`span`, {
                    class: `fmfm-setting__mark`,
                    "aria-hidden": `true`
                }, null, -1), G(` ` + F(S.value) + `設定 `, 1)]), U(`div`, Zm, [U(`div`, Qm, [U(`div`, $m, F(w.value) + `速度`, 1), W(Mm, {
                    target: x.fmfmTarget,
                    speed: C.value,
                    "onUpdate:speed": t[1] ||= e => C.value = e,
                    advice1: E.value
                }, null, 8, [`target`, `speed`, `advice1`])]), U(`div`, eh, [t[21] ||= U(`div`, {
                    class: `setting-title`
                }, `止める条件`, -1), W(zm, {
                    title: `指定した人数に足あとをつけたら停止させる`,
                    id: `stop-over-count`,
                    advice1: D.value,
                    checked: R(r)[x.fmfmTarget].fmfmStopRule.stopWhenOverCount,
                    "onUpdate:checked": t[2] ||= e => R(r)[x.fmfmTarget].fmfmStopRule.stopWhenOverCount = e,
                    "slider-value": R(r)[x.fmfmTarget].fmfmStopRule.countLimit,
                    "onUpdate:sliderValue": t[3] ||= e => R(r)[x.fmfmTarget].fmfmStopRule.countLimit = e,
                    "slider-min": 100,
                    "slider-max": 1e4,
                    "slider-step": 100
                }, null, 8, [`advice1`, `checked`, `slider-value`])]), k.value && R(r).Tinder.tinderSwipeRule ? (V(), H(`div`, th, [t[22] ||= U(`div`, {
                    class: `setting-title`
                }, `スワイプ条件`, -1), U(`div`, nh, [W(zm, {
                    title: `ランダムにBadする`,
                    id: `randam-nope`,
                    advice1: ``,
                    checked: R(r).Tinder.tinderSwipeRule.nopeRandom,
                    "onUpdate:checked": t[4] ||= e => R(r).Tinder.tinderSwipeRule.nopeRandom = e,
                    "slider-value": R(r).Tinder.tinderSwipeRule.nopeRandomPercentage,
                    "onUpdate:sliderValue": t[5] ||= e => R(r).Tinder.tinderSwipeRule.nopeRandomPercentage = e,
                    "slider-min": 0,
                    "slider-max": 100,
                    "slider-step": 1,
                    unit: `%`
                }, null, 8, [`checked`, `slider-value`]), W(Gm, {
                    title: `業者は「いいね」しない`,
                    id: `skip-good-vender`,
                    advice1: ``,
                    checked: R(r).Tinder.tinderSwipeRule.nopeBot,
                    "onUpdate:checked": t[6] ||= e => R(r).Tinder.tinderSwipeRule.nopeBot = e
                }, null, 8, [`checked`])])])) : K(``, !0), k.value ? (V(), H(`div`, rh, [t[24] ||= U(`div`, {
                    class: `setting-title`
                }, `自動メッセージ送信`, -1), U(`div`, ih, [W(Gm, {
                    title: `マッチした相手に固定メッセージを送る`,
                    id: `send-like-match`,
                    advice1: ``,
                    checked: R(r)[x.fmfmTarget].autoMessage,
                    "onUpdate:checked": t[7] ||= e => R(r)[x.fmfmTarget].autoMessage = e
                }, null, 8, [`checked`]), t[23] ||= U(`div`, {
                    class: `k-bg-pink-50 k-rounded-[10px] k-px-[12px] k-py-[8px] k-text-gray-500 k-text-[11px] k-leading-[1.7]`
                }, [U(`p`, null, [G(` ふむふむ君動作中にマッチした相手の内、`), U(`br`), G(`メッセージのやりとりが無い人にのみ定型文を送信します。 `)])], -1), Gn(U(`input`, {
                    class: P([{
                        "!k-text-gray-200": !T.value
                    }, `k-border-[1px] k-border-solid k-border-gray-300 k-w-full k-px-4 k-py-2 k-rounded focus:k-border-blue-500 focus:k-shadow-outline k-outline-none`]),
                    disabled: !T.value,
                    placeholder: `はじめまして`,
                    type: `text`,
                    "onUpdate:modelValue": t[8] ||= e => R(r)[x.fmfmTarget].message = e
                }, null, 10, ah), [
                    [Qo, R(r)[x.fmfmTarget].message]
                ])])])) : K(``, !0), U(`div`, oh, [x.fmfmTarget == `Pairs` && !y() || x.fmfmTarget == `With` ? (V(), H(`div`, sh, ` 定期的なリロード `)) : (V(), H(`div`, ch, `その他`)), A.value && R(r).Tokare.tokareFmfmRule ? (V(), H(`div`, lh, [W(Gm, {
                    title: `自動で「いいね」する`,
                    id: `tokare-auto-good`,
                    advice1: ``,
                    checked: R(r).Tokare.tokareFmfmRule.autoLike,
                    "onUpdate:checked": t[9] ||= e => R(r).Tokare.tokareFmfmRule.autoLike = e
                }, null, 8, [`checked`])])) : K(``, !0), x.fmfmTarget == `With` && R(r).With.withFmfmRule ? (V(), H(`div`, uh, [W(zm, {
                    title: `指定した人数を踏んだらリロードして再開する`,
                    id: `with-reload-over-count`,
                    advice1: `定期的にリロードすることで、よりアクティブなユーザーに足あとをつけることができます。検索設定を「ログインが新しい順」に設定して使用すると効果的です。500人程度を推奨しています。`,
                    checked: R(r).With.withFmfmRule.reload.enable,
                    "onUpdate:checked": t[10] ||= e => R(r).With.withFmfmRule.reload.enable = e,
                    "slider-value": R(r).With.withFmfmRule.reload.count,
                    "onUpdate:sliderValue": t[11] ||= e => R(r).With.withFmfmRule.reload.count = e,
                    "slider-min": 100,
                    "slider-max": 1e3,
                    "slider-step": 100,
                    unit: `人`
                }, null, 8, [`checked`, `slider-value`])])) : K(``, !0), x.fmfmTarget == `Pairs` ? (V(), H(`div`, dh, [W(zm, {
                    title: `指定した人数を踏んだら画面をリロードして再開する`,
                    id: `pairs-reload-over-count`,
                    advice1: `数百人を超えると動作が重くなるため、リロードして軽い状態で再開します。新しくログインした人にも足あとが届きます。`,
                    advice2: `検索の並び順を「ログインが新しい順」にし、400人程度での利用がおすすめです。`,
                    checked: R(r).Pairs.pairsFmfmRule.reload.enable,
                    "onUpdate:checked": t[12] ||= e => R(r).Pairs.pairsFmfmRule.reload.enable = e,
                    "slider-value": R(r).Pairs.pairsFmfmRule.reload.count,
                    "onUpdate:sliderValue": t[13] ||= e => R(r).Pairs.pairsFmfmRule.reload.count = e,
                    "slider-min": 100,
                    "slider-max": 1e3,
                    "slider-step": 100,
                    unit: `人`
                }, null, 8, [`checked`, `slider-value`])])) : K(``, !0), x.fmfmTarget == `Tinder` ? (V(), H(`div`, fh, [W(Gm, {
                    title: `人が見つからないときに自動でリロードする`,
                    id: `tinder-auto-reload-no-target`,
                    advice1: ``,
                    checked: R(r)[x.fmfmTarget].autoReload,
                    "onUpdate:checked": t[14] ||= e => R(r)[x.fmfmTarget].autoReload = e
                }, null, 8, [`checked`])])) : K(``, !0)]), x.fmfmTarget == `Pairs` && h.value ? (V(), H(`div`, ph, [t[25] ||= U(`div`, {
                    class: `setting-title`
                }, `開発者モード`, -1), U(`div`, mh, [W(Gm, {
                    title: `モザイクをかける`,
                    id: `pairs-mozaic`,
                    advice1: `チェックしたあとページをリロードしてください`,
                    checked: p.value,
                    "onUpdate:checked": t[15] ||= e => m(e)
                }, null, 8, [`checked`])])])) : K(``, !0)], 512), U(`div`, {
                    class: `fmfm-setting__foot`,
                    onClick: M
                }, [U(`div`, hh, F(b.value ? `... 保存中` : `保存して閉じる`), 1)])], 4)) : K(``, !0)], 64))
            }
        }), [
            [`__scopeId`, `data-v-b156b35f`]
        ]),
        _h = ``;
    try {
        _h = chrome.runtime.getURL(``)
    } catch {
        _h = ``
    }
    var vh = e => `${_h}${e.replace(/^\//,``)}`,
        yh = () => {
            try {
                return !chrome.runtime?.id
            } catch {
                return !0
            }
        };

    function bh() {
        if (document.getElementById(`fmfm-font`)) return;
        let e = document.createElement(`style`);
        e.id = `fmfm-font`, e.textContent = [400, 700, 800].map(e => `@font-face{font-family:'LINE Seed JP';font-weight:${e};font-display:swap;src:url(${vh(`src/assets/fonts/LINESeedJP-${e}.woff2`)}) format('woff2');}`).join(``), document.head.appendChild(e)
    }
    var xh = {
            class: `k-absolute k-top-[0px] k-right-[0px] k-h-[36px] k-w-[36px] k-flex k-justify-center k-items-center hover:k-scale-105 k-cursor-pointer`
        },
        Sh = xr({
            __name: `CloseButton`,
            emits: [`click`],
            setup(e, {
                emit: t
            }) {
                let n = t,
                    r = () => {
                        n(`click`)
                    };
                return (e, t) => {
                    let n = Kr(`fa`);
                    return V(), H(`div`, xh, [W(n, {
                        class: `k-rounded-full k-w-[18px] k-h-[18px] k-p-[2px] k-text-white k-bg-green-400`,
                        icon: `xmark`,
                        onClick: t[0] ||= e => r()
                    })])
                }
            }
        }),
        Ch = {
            key: 0,
            class: `k-fixed k-z-[20000] k-rounded-[8px] k-bg-white k-w-[190px] k-h-[173px] k-m-[5px]`
        },
        wh = hp(xr({
            __name: `Version`,
            props: {
                visible: {
                    type: Boolean
                }
            },
            emits: [`click`],
            setup(e, {
                emit: t
            }) {
                let n = t,
                    r = () => {
                        n(`click`)
                    };
                return (t, n) => {
                    let i = Kr(`fa`);
                    return e.visible ? (V(), H(`div`, Ch, [W(Sh, {
                        onClick: n[0] ||= e => r()
                    }), U(`div`, {
                        class: `k-text-[10px] k-flex k-justify-start k-items-center k-pl-[4px] k-w-[150px] k-h-[36px] hover:k-underline`,
                        onClick: n[1] ||= e => R(zp)()
                    }, [W(i, {
                        class: `!k-w-[12px] k-mr-[2px]`,
                        icon: `twitter`,
                        type: `fab`
                    }), n[2] ||= G(` 機能リクエストはDMまで `, -1)]), n[3] ||= ka(`<div class="k-h-[130px] k-px-[4px] k-overflow-y-scroll k-flex k-flex-col k-gap-[6px]" data-v-c4117d12><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.9.6(2026.12.22) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 東カレデートで、次のお相手の読み込みが遅いときに途中で止まってしまう問題を修正。読み込み直して続きから再開します </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.9.5(2026.12.21) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 東カレデートで、検索条件を変えている間にスマホ表示の案内が出てしまう問題を修正 </p><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> お支払いが確認できないとき、カードの確認をお知らせするように（確認できるまで有料プランはそのまま使えます） </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.9.4(2026.12.16) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> withで、一覧の読み込みが遅いときに止まってしまう問題を修正。読み込み直して自動で続けます </p><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> withで、途中に出るキャンペーンのお知らせを自動で閉じるように </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.9.3(2026.12.16) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 東カレデートに、人数のリセットボタンを追加（有料プラン） </p><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 公式サイトが、インストール済みの方に合った案内を出せるように対応 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.9.2(2026.11.28) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 有料プランの特典（攻略記事3本）を追加。アイコンの左の🎁から開けます </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.9.1(2026.11.27) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 使い方ガイドを改善、軽微な不具合を修正 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.9.0(2026.11.24) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 全面リニューアル。使い方ガイドを追加し、会員ステータスを見やすく改善 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.59(2026.7.12) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>Tinderバグ修正</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.58(2026.5.16) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>UI改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.57(2025.11.20) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>tinderの動作改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.56(2025.7.23) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> withのリロード動作の改善 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.55(2025.5.5) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>バグ修正</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.53(2025.5.4) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>UIの改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.52(2025.4.8) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsの動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.51(2025.4.3) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsの動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.50(2025.4.2) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsの動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.49(2025.3.27) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsの動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.48(2025.2.15) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>Pairsの停止対策</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.47(2025.2.12) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>Pairsの動作改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.46(2025.1.7) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsの仕様変更対応 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.45(2024.11.11) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Tinderのアプデ対応 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.44(2024.10.19) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Googleのアプデによる障害対応 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.43(2024.10.19) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 不具合対策のためロールバック </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.42(2024.10.13) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>pairsの安定化</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.41(2024.9.30) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>withの安定化</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.40(2024.9.21) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>東カレのUI改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.39(2024.9.18) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>軽微な改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.38(2024.9.4) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Tinder仕様変更に対応 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.37(2024.8.29) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>with安定化</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.36(2024.8.28) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> withが止まる問題を解決 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.35(2024.8.21) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> セキュリティを強化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.34(2024.7.23) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsのマイタグページ仕様変更に対応 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.33(2024.6.13) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsのリロード後の動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.32(2024.5.12) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsの動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.31(2024.5.9) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsのマイタグで動作しない問題を解決 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.30(2024.5.8) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsの動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.29(2024.3.18) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsに定期リロードを実装 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.28(2024.3.14) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>pairsのバグ修正</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.27(2024.3.13) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsの仕様変更に対応 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.26(2024.1.27) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> pairsのコミュニケーションで動作しない問題を解決 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.25(2024.1.15) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> withに定期的にリロードする機能を追加 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.24(2024.1.13) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> ペアーズのホップアップ機能削除 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.23(2023.12.18) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> ペアーズの動作改善 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.22(2023.12.16) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> ペアーズのメモリ対策機能を選択可能にしました </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.21(2023.12.8) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>動作の軽量化</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.20(2023.11.7) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>軽微な修正</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.19(2023.10.17) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>Edge対応</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.18(2023.08.31) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> TinderのランダムBad機能復活 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.17(2023.08.25) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsの動作安定化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.16(2023.08.21) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Tinderのexplore(今夜ひま？等)で動作するよう修正しました。 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.15(2023.08.03) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Tinderの距離制限機能のバグを修正しました。 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.14(2023.06.28) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> 足あとスピードの最大を30sまで設定可能にしました。 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.13(2023.06.21) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>UI改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.12(2023.06.05) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>東カレ機能強化</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.11(2023.05.22) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> UI改善・Tinder機能強化 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.10(2023.05.8) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>UI改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.9(2023.04.25) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>Pairs不具合修正</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.8(2023.04.20) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Tinder固定メッセ送信機能 </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.7(2023.03.25) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>東カレデート対応</p><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>設定機能強化</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.6(2023.03.04) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>UI改善</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.5(2023.02.14) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12>動作安定化</p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.4(2022.12.5) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsのポップアップ動作を選択式にしました </p></div><div data-v-c4117d12><h1 class="k-text-[10px] k-text-fmfm-text-900 k-underline" data-v-c4117d12> v7.8.3(2022.11.28) </h1><p class="k-text-[10px] k-text-fmfm-text-500 k-m-0" data-v-c4117d12> Pairsコミュニティページ対応 </p></div></div>`, 1)])) : K(``, !0)
                }
            }
        }), [
            [`__scopeId`, `data-v-c4117d12`]
        ]),
        Th = {
            key: 0,
            class: `k-shadow-2xl k-fixed k-bottom-[12px] k-right-[12px] k-flex k-justify-center k-items-center k-z-[30002] k-w-[600px] k-h-auto k-rounded-[8px] k-text-[8px] k-bg-[#01b1e7] k-text-white k-border-solid k-border-yellow-200 k-border-[0px]`
        },
        Eh = {
            class: `k-w-full`
        },
        Dh = {
            class: `k-p-[16px] k-flex k-flex-col k-gap-[8px]`
        },
        Oh = {
            key: 0,
            class: `k-text-[16px]`
        },
        kh = {
            class: `k-text-[24px] k-font-bold`
        },
        Ah = {
            key: 1,
            class: `k-flex k-justify-start k-items-center k-text-[16px] k-font-bold`
        },
        jh = {
            class: `k-w-full`
        },
        Mh = xr({
            __name: `Warning`,
            setup(e) {
                let {
                    mode: t,
                    visible: n,
                    message: r,
                    percentage: i,
                    showIndicator: a,
                    remainSeconds: o
                } = J(Pp());
                return (e, s) => {
                    let c = Kr(`fa`);
                    return R(n) ? (V(), H(`div`, Th, [U(`div`, Eh, [U(`div`, Dh, [R(t) == `waiting` ? (V(), H(`p`, Oh, [U(`span`, kh, F(R(o) / 1e3) + `秒`, 1), s[0] ||= G(` 待機中 `, -1)])) : K(``, !0), R(t) == `waiting` || R(t) == `warning` || R(t) == `parmanent` ? (V(), H(`p`, Ah, [R(t) == `warning` ? (V(), xa(c, {
                        key: 0,
                        class: `!k-w-[20px] k-mr-1`,
                        icon: `triangle-exclamation`
                    })) : K(``, !0), G(F(R(r)), 1)])) : K(``, !0)]), U(`div`, jh, [R(a) ? (V(), H(`div`, {
                        key: 0,
                        class: `k-h-[8px] k-mb-[16px] k-rounded-[4px] k-ml-[16px] k-bg-green-200`,
                        style: se(`width: ${568*R(i)/100}px;}`)
                    }, null, 4)) : K(``, !0)])])])) : K(``, !0)
                }
            }
        }),
        Nh = e => new Promise(t => setTimeout(t, e)),
        Ph = async (e, t = `black`) => {
            let n = document.createElement(`div`);
            n.style.position = `fixed`, n.style.bottom = `30px`, n.style.right = `10px`, n.style.color = t, n.style.fontSize = `18px`, n.style.fontWeight = `bold`, n.style.zIndex = `30000`, n.textContent = `${(e/1e3).toFixed(2)}秒待機中...`, document.body.insertAdjacentElement(`afterbegin`, n), await Nh(e), document.body.removeChild(n)
        }, $ = {
            doNotUseMobileUI: {
                text: `PC向けの表示に戻してください`,
                time: 3e3,
                timerate: 100,
                mode: `warning`
            },
            reachFreeLimit: {
                text: `無料会員の上限に達しました`,
                time: 3e3,
                timerate: 100,
                mode: `warning`
            },
            utils: {
                pairs: {
                    endMytag: {
                        text: `足跡をつけ終わりました。動作を終了します`,
                        time: 6e3,
                        timerate: 100,
                        mode: `waiting`
                    }
                }
            },
            canNotFindMoreUser: {
                text: `ユーザーが見つかりません`,
                time: 3e3,
                timerate: 100,
                mode: `warning`
            },
            failSwipe: {
                text: `スワイプに失敗しました`,
                time: 3e3,
                timerate: 100,
                mode: `warning`
            },
            saveMemory: {
                pairs: {
                    text: `Pairsの動作が重たくなっています。メモリ消費量を抑えるため30s待機します。`,
                    time: 3e4,
                    timerate: 1e3,
                    mode: `waiting`
                }
            },
            additionalLongWait: {
                pairs: {
                    text: `読み込みに時間がかかっているため10s待機します。`,
                    time: 1e4,
                    timerate: 1e3,
                    mode: `waiting`
                },
                pairsImageLoad: {
                    text: `画像の読み込みに時間がかかっています。画面が読み込まれるまで30秒待機します。最大5回繰り返す場合がございますが、正常な動作ですのでそのままお待ちください。`,
                    time: 3e4,
                    timerate: 1e3,
                    mode: `waiting`
                },
                with: {
                    level1: {
                        text: `読み込みに時間がかかっているため4s待機します。`,
                        time: 4e3,
                        timerate: 100,
                        mode: `waiting`
                    },
                    level2: {
                        text: `読み込みに時間がかかっているため8s待機します。`,
                        time: 8e3,
                        timerate: 100,
                        mode: `waiting`
                    }
                }
            },
            waitAfterReload: {
                pairs: {
                    text: `再開までお待ち下さい`,
                    time: 1e4,
                    timerate: 100,
                    mode: `waiting`
                }
            },
            wrongURL: {
                pairsMyTagIsNotOpen: {
                    text: `足あとをつけたいマイタグページを開いてから実行してください`,
                    time: 3e3,
                    timerate: 100,
                    mode: `warning`
                },
                pairs: {
                    text: `「検索」または「マイタグ」ページを開いてから開始してください。`,
                    time: 3e3,
                    timerate: 100,
                    mode: `warning`
                },
                pairsLogout: {
                    text: `ペアーズにログインしてください`,
                    time: 3e3,
                    timerate: 100,
                    mode: `warning`
                },
                with: {
                    text: `「さがす」または「#好みカード」ページで動作します`,
                    time: 3e3,
                    timerate: 100,
                    mode: `warning`
                }
            },
            reload: {
                with: {
                    text: `アクティブなユーザーに足あとをつけるためリロードします。`,
                    time: 4e3,
                    timerate: 100,
                    mode: `waiting`
                },
                withForceReload: {
                    text: `一覧の読み込みに時間がかかっているため、ページを読み込み直して自動で再開します。`,
                    time: 4e3,
                    timerate: 100,
                    mode: `waiting`
                },
                pairs: {
                    text: `アクティブなユーザーに足あとをつけるため定期的にリロードし、10秒後に再開します。設定からオフにすることができます。`,
                    time: 4e3,
                    timerate: 100,
                    mode: `waiting`
                },
                pairsForceReload: {
                    text: `読み込みに失敗したためページをリロードします。10秒後に再開します。`,
                    time: 1e4,
                    timerate: 100,
                    mode: `waiting`
                },
                autoStart: {
                    text: `自動で再開します。`,
                    time: 2e3,
                    timerate: 100,
                    mode: `warning`
                }
            },
            forceReload: {
                pairsImageLoadError: {
                    text: `画像の読み込みに時間がかかっています。10秒後にページを自動で再読み込みし、処理を再開します。複数回繰り返す場合がございますが、正常な動作ですのでそのままお待ちください。`,
                    time: 6e3,
                    timerate: 100,
                    mode: `waiting`
                },
                pairsPageLoadError: {
                    text: `ページの読み込みに時間がかかっています。10秒後にページを自動で再読み込みし、処理を再開します。複数回繰り返す場合がございますが、正常な動作ですのでそのままお待ちください。`,
                    time: 6e3,
                    timerate: 100,
                    mode: `waiting`
                }
            },
            canNotResetCount: {
                text: `動作中はカウントをリセットできません。`,
                time: 2e3,
                timerate: 100,
                mode: `warning`
            }
        }, Fh = Us(`pairs`, () => {
            let e = Pp(),
                t = Qp(),
                n = Np(),
                r = xm(),
                {
                    user: i
                } = J(n),
                {
                    count: a
                } = J(t),
                {
                    setting: o
                } = J(r),
                s = L(!1),
                c = L(`stop`),
                l = L(!1),
                u = L({
                    start: new Date,
                    end: new Date,
                    count: 0
                }),
                d = L(0),
                {
                    getLocalStorage: f,
                    setLocalStorage: p
                } = Kp(),
                m = {
                    isReloadEnabled: () => o.value.Pairs.pairsFmfmRule?.reload.enable ?? !1,
                    shouldReload: e => {
                        if (o.value.Pairs.pairsFmfmRule) {
                            let t = o.value.Pairs.pairsFmfmRule.reload.enable,
                                n = o.value.Pairs.pairsFmfmRule?.reload.count;
                            return t && e > n
                        }
                        return !1
                    },
                    shouldAutoStart: async () => await f(`pairsAutoStart`) ?? !1,
                    shouldForceAutoStart: async () => await f(`pairsForceAutoStart`) ?? !1,
                    getPairsFmfmPage: async () => await f(`pairsFmfmPage`) ?? `search`,
                    setPairsFmfmPage: async e => {
                        await p({
                            pairsFmfmPage: e
                        })
                    },
                    getPairsFmfmMytagPage: async () => await f(`pairsFmfmMytagPage`) ?? null,
                    setPairsFmfmMytagPage: async e => {
                        await p({
                            pairsFmfmMytagPage: e
                        })
                    },
                    getCount: async () => await f(`pairsCountForReload`) ?? 0,
                    setCount: async e => {
                        await p({
                            pairsCountForReload: e
                        })
                    },
                    resetCount: async () => {
                        await m.setCount(0)
                    },
                    enableAutoStart: async () => {
                        await p({
                            pairsAutoStart: !0
                        })
                    },
                    disableAutoStart: async () => {
                        await p({
                            pairsAutoStart: !1
                        })
                    },
                    enableForceAutoStart: async () => {
                        await p({
                            pairsForceAutoStart: !0
                        })
                    },
                    disableForceAutoStart: async () => {
                        await p({
                            pairsForceAutoStart: !1
                        })
                    },
                    reload: async (n = null) => {
                        let r = t.count - d.value,
                            i = o.value.Pairs.pairsFmfmRule?.reload.count;
                        if (console.log(`定期リロード : 現在実行中のカウント=${r}, 定期リロード閾値=${i}, assignUrl=${n}`), m.shouldReload(r)) {
                            await e.dispatchMessage($.reload.pairs), await m.enableAutoStart();
                            let t = await m.getCount();
                            return await m.setCount(t + r), await re(), n ? location.href = n : location.href = `https://pairs.lv/search/all`, !0
                        }
                        return !1
                    },
                    forceReload: async (e = null) => {
                        let n = t.count - d.value;
                        await m.enableForceAutoStart();
                        let r = await m.getCount();
                        return await m.setCount(r + n), console.log(`強制リロード: リロードコントローラのカウント=${r} ,現在実行中のカウント=${n}, リロードコントローラに反映させるカウント=${r+n}, assignUrl=${e}`), await re(), e ? location.href = e : location.href = `https://pairs.lv/search/all`, !0
                    }
                },
                h = L(0),
                g = L(0);
            Ir(async () => {
                let n = location.href;
                new MutationObserver(() => {
                    let e = location.href;
                    e !== n && (n = e, r())
                }).observe(document, {
                    subtree: !0,
                    childList: !0
                });

                function r() {
                    c.value == `stop` && (g.value = 0, h.value = 0)
                }
                Wp() && await e.dispatchMessage($.doNotUseMobileUI), console.log(`startCountを${t.count}で初期化しました`), d.value = t.count, await _()
            });
            let _ = async () => {
                console.log(`自動スタート`);
                let t = await m.shouldForceAutoStart(),
                    n = await m.shouldAutoStart();
                (t || n) && e.dispatchMessage($.waitAfterReload.pairs), await Q(12e3);
                let r = await m.getPairsFmfmMytagPage(),
                    i = await m.shouldForceAutoStart();
                if (console.log(`強制リロード : ${i}`), i) {
                    if (await m.disableForceAutoStart(), E(`読み込み中`)) {
                        console.log(`白飛び検知`), await e.dispatchMessage($.forceReload.pairsPageLoadError), await m.forceReload(r);
                        return
                    }
                    y({
                        resetCountForReload: !1,
                        isAutoStart: !0
                    });
                    return
                }
                let a = await m.shouldAutoStart();
                if (console.log(`定期的なリロード : ${a}`), a) {
                    if (await m.disableAutoStart(), E(`読み込み中`)) {
                        console.log(`白飛び検知`), await e.dispatchMessage($.forceReload.pairsPageLoadError), await m.forceReload(r);
                        return
                    }
                    y({
                        resetCountForReload: !1,
                        isAutoStart: !0
                    })
                }
            }, v = async () => {
                let e = [...Array.from(document.querySelectorAll(`a[href*='/search/all']`))];
                e?.[0] && (e?.[0]?.click(), await Q(3e3))
            }, y = async (n = {
                resetCountForReload: !0,
                isAutoStart: !1
            }) => {
                c.value = `walk`;
                let r = 0,
                    i = null;
                if (n.isAutoStart) {
                    let e = await m.getPairsFmfmPage();
                    if (i = await m.getPairsFmfmMytagPage(), e == `mytag` && (location.href == `https://pairs.lv/mytag` || /real_mind_matching/.test(location.href))) {
                        await m.forceReload(i);
                        return
                    }
                } else if (x()) await m.setPairsFmfmPage(`search`), await m.setPairsFmfmMytagPage(null), await v();
                else if (/mytag\/view/.test(location.href)) i = await ce(location.href), await m.setPairsFmfmPage(`mytag`), await m.setPairsFmfmMytagPage(i);
                else {
                    if (S()) {
                        e.dispatchMessage($.wrongURL.pairsMyTagIsNotOpen), c.value = `stop`;
                        return
                    }
                    await m.setPairsFmfmPage(`search`), await m.setPairsFmfmMytagPage(null)
                }
                if (n.resetCountForReload && await m.resetCount(), u.value = {
                        start: new Date,
                        count: 0
                    }, console.log(`startCountを${t.count}で初期化しました`), d.value = t.count, oe()) e.dispatchMessage($.wrongURL.pairsLogout), c.value = `stop`;
                else if (!b()) e.dispatchMessage($.wrongURL.pairs), c.value = `stop`;
                else if (T.value) e.dispatchMessage($.reachFreeLimit), c.value = `stop`;
                else {
                    for (await w() && k(); !s.value;) {
                        let t = ne(),
                            n = h.value <= t.length && h.value != 0 ? h.value : 0,
                            a = !1;
                        for (let o = n; o < t.length && !(s.value || T.value || await w()); o++) h.value = o, console.log(`現在のインデックス : ${o}, 足跡対象の人数 : ${t.length}`), o == n ? await D(t[o]) || (await e.dispatchMessage($.forceReload.pairsImageLoadError), await m.forceReload(i)) : o == t.length - 1 ? await re() : (await ie(r) ? r = 0 : r++, console.log(`loadNextGirlFailCount = ${r}`), r > 5 && (await e.dispatchMessage($.forceReload.pairsImageLoadError), await m.forceReload(i))), await Q(100), await te(), a = await m.reload(i);
                        if (s.value || T.value || await w()) break;
                        if (await re(), await M(8, a, i) == `no_loading`) {
                            await e.dispatchMessage($.utils.pairs.endMytag), k();
                            break
                        }
                        if (s.value) break;
                        await Q(500)
                    }
                    k(), c.value = `stop`, s.value = !1
                }
            }, b = () => /search\/all/.test(location.href) || /mytag/.test(location.href), x = () => /search\/group/.test(location.href) || /search\/pickup/.test(location.href) || /real_mind_matching/.test(location.href), S = () => location.href == `https://pairs.lv/mytag`, C = L(0), w = async () => {
                let e = o.value.Pairs.fmfmStopRule.stopWhenOverCount,
                    n = await m.getCount() + t.count - d.value;
                return console.log(`[足跡制限モニタ] 自動停止 = ${e?`有効`:`無効`} , カウント = ${n}`), C.value = o.value.Pairs.fmfmStopRule.countLimit - n, e && n > o.value.Pairs.fmfmStopRule.countLimit - 1
            }, T = q(() => !i.value?.isVIP && a.value >= o.value.Pairs.limit), E = (e, t = `div`) => {
                let n = Array.from(document.querySelectorAll(t)).some(t => t.textContent?.includes(e)),
                    r = document.querySelector(`#maincontent img`) !== null;
                return n && !r ? (console.log(`ローディング状態が検出されました`), !0) : !1
            }, D = async e => {
                O(e, `yellow`), e.click(), await t.countup();
                let n = await N(`img[src*='width=1125']`, 8e3);
                return !n && (console.log(`画像読み込みがタイムアウトしました。再トライします。`), e.click(), !await N(`img[src*='width=1125']`, 8e3)) ? (console.log(`再トライでも画像読み込みがタイムアウトしました。`), !1) : (O(e, `white`), n)
            }, O = (e, t = `blue`) => {
                let n = e.querySelector(`img`);
                n && (n.style.border = `solid 4px ${t}`)
            }, k = () => {
                c.value = `wait`, s.value = !0, m.disableAutoStart(), m.disableForceAutoStart(), u.value = {
                    ...u.value,
                    end: new Date,
                    count: t.count - d.value,
                    setting: o.value.Pairs
                }, l.value = !0, setTimeout(() => {
                    l.value = !1
                }, xp)
            }, A = () => /community/.test(location.href) || /mytag/.test(location.href), ee = () => /search/.test(location.href), j = async () => {
                let e = await m.getPairsFmfmPage(),
                    t = await m.getPairsFmfmMytagPage();
                return e == `search` ? x() && await v() : e == `mytag` && e == `mytag` && (S() || /real_mind_matching/.test(location.href)) && await m.forceReload(t), t
            }, M = async (t = 8, n = !1, r = null) => {
                if (n) return console.log(`リロードが効いていません`), await Q(3e3), await m.forceReload(r), `reload`;
                let i = ne().length,
                    a = await j();
                console.log(`スクロール中のリロードURL = ${a}`), await Up(6e3);
                let o = ne().length;
                if (console.log(`スクロール前のターゲット数: ${i}, スクロール後のターゲット数: ${o} `), o <= i) {
                    let n = 8 - t + 1;
                    return await e.dispatchMessage({
                        text: `足あと対象の読み込みに時間がかかっています。画面が読み込まれるまで10秒待機します。最大8回繰り返す場合がございますが、正常な動作ですのでそのままお待ちください。(現在${n}回目)`,
                        time: 1e4,
                        timerate: 100,
                        mode: `waiting`
                    }), o = ne().length, console.log(`画面読み込み待機後`), console.log({
                        cur: i,
                        next: o
                    }), o > i ? `success` : t == 1 ? (await e.dispatchMessage($.forceReload.pairsImageLoadError), await m.forceReload(a), `reload`) : t == 6 && A() && !se() ? `no_loading` : await M(t - 1)
                }
                return `success`
            }, te = async () => {
                await Ph(Hp(o.value.Pairs.fmfmSpeed?.min ?? .5, o.value.Pairs.fmfmSpeed?.max ?? 1.5))
            };

            function N(t, n, r = !1) {
                return new Promise(i => {
                    let a, o = 0,
                        s = new MutationObserver(() => {
                            document.querySelector(t) && c()
                        }),
                        c = () => {
                            console.log(`[timeElapsed]`, o);
                            let c = document.querySelector(t);
                            c && c.complete && c.naturalHeight !== 0 ? (a && clearInterval(a), s.disconnect(), r && e.hidePermanentMessage(), i(!0)) : o >= n ? (a && clearInterval(a), s.disconnect(), r && e.hidePermanentMessage(), i(!1)) : o += 100
                        };
                    a = setInterval(c, 100), r && e.dispatchMessage($.additionalLongWait.pairsImageLoad), s.observe(document.body, {
                        childList: !0,
                        subtree: !0
                    }), c()
                })
            }
            let ne = () => {
                    let e = `/mytag/view`;
                    return ee() && (e = `/search/all/partner`), [...Array.from(document.querySelectorAll(`a[href*='${e}']`))]
                },
                re = async () => {
                    console.log(`close`);
                    let e = Array.from(document.querySelectorAll(`nav title`)).filter(e => e.innerHTML.includes(`閉じる`));
                    if (e.length >= 1) return e[0].parentElement?.parentElement?.click(), !0;
                    {
                        await Q(1e3), console.log(`close retry`);
                        let e = Array.from(document.querySelectorAll(`nav title`)).filter(e => e.innerHTML.includes(`閉じる`));
                        return e.length >= 1 && (e[0].parentElement?.parentElement?.click(), !0)
                    }
                }, ie = async e => {
                    let n = Array.from(document.querySelectorAll(`title`)).filter(e => e.innerHTML.includes(`次のお相手`));
                    return n.length >= 1 ? (n[0].parentElement?.parentElement?.click(), await t.countup(), await N(`img[src*='width=1125']`, e > 0 ? 3e4 : 12e3, e > 0)) : (console.log(`次のお相手ボタンが見つかりません`), !1)
                }, ae = e => {
                    let t = window.getComputedStyle(e);
                    if (t.display === `none` || t.visibility === `hidden` || t.opacity === `0`) return !1;
                    let n = e.getBoundingClientRect();
                    return n.width !== 0 || n.height !== 0
                }, oe = () => !!document.querySelector(`a[href*=login]`);

            function se() {
                return Array.from(document.querySelectorAll(`div`)).find(e => (e.textContent ?? ``).includes(`読み込み中`) ? ae(e) : !1) ? (console.log(`ローディング状態が検出されました`), !0) : !1
            }
            let ce = e => {
                let t = e.match(/^(https:\/\/pairs\.lv\/mytag\/view\/\d+)/);
                return t ? t[1] : null
            };
            return {
                start: y,
                stop: k,
                hasReachedToLimit: T,
                status: c,
                setting: o,
                stopLatch: l,
                fmfmResult: u,
                startCount: d,
                remainCount: C
            }
        }), Ih = () => {
            location.reload()
        }, Lh = Us(`with`, () => {
            let e = Pp(),
                t = Qp(),
                n = Np(),
                {
                    setting: r
                } = J(xm()),
                {
                    user: i
                } = J(n),
                {
                    count: a
                } = J(t),
                o = L(!1),
                s = L(`stop`),
                c = new Set,
                l = L(!1),
                u = L({
                    start: new Date,
                    end: new Date,
                    count: 0
                }),
                d = L(0),
                f = {
                    isReloadEnabled: () => r.value.With.withFmfmRule?.reload.enable ?? !1,
                    shouldReload: e => {
                        if (r.value.With.withFmfmRule) {
                            let t = r.value.With.withFmfmRule.reload.enable,
                                n = r.value.With.withFmfmRule?.reload.count;
                            return t && e > n
                        }
                        return !1
                    },
                    shouldAutoStart: async () => {
                        let e = await p(`withAutoStart`);
                        return e ??= !1, e
                    },
                    getCount: async () => await p(`withCountForReload`) ?? 0,
                    setCount: async e => {
                        await m({
                            withCountForReload: e
                        })
                    },
                    resetCount: async () => {
                        await f.setCount(0)
                    },
                    enableAutoStart: async () => {
                        await m({
                            withAutoStart: !0
                        })
                    },
                    disableAutoStart: async () => {
                        await m({
                            withAutoStart: !1
                        })
                    },
                    reload: async () => {
                        let n = t.count - d.value,
                            i = r.value.With.withFmfmRule?.reload.count;
                        if (console.log({
                                currentCount: n,
                                reloadCountLimit: i
                            }), f.shouldReload(n)) {
                            await e.dispatchMessage($.reload.with), await f.enableAutoStart();
                            let t = await f.getCount();
                            await f.setCount(t + n);
                            let r = await p(`withStartUrl`);
                            return r ? window.location.href = r : Ih(), !0
                        }
                        return !1
                    },
                    forceReload: async () => {
                        let n = t.count - d.value;
                        console.log(`[forceReload]`, {
                            currentCount: n
                        });
                        let r = await p(`withForceReloadStreak`) ?? 0;
                        await m({
                            withForceReloadStreak: r + 1,
                            withVisited: Array.from(c).slice(-5e3)
                        }), await e.dispatchMessage($.reload.withForceReload), await f.enableAutoStart();
                        let i = await f.getCount();
                        await f.setCount(i + n);
                        let a = await p(`withStartUrl`);
                        return a ? window.location.href = a : Ih(), !0
                    }
                },
                {
                    getLocalStorage: p,
                    setLocalStorage: m
                } = Kp();
            Ir(async () => {
                let t = location.href;
                new MutationObserver(() => {
                    let e = location.href;
                    e !== t && (t = e, n())
                }).observe(document, {
                    subtree: !0,
                    childList: !0
                });

                function n() {
                    s.value == `stop` && c.clear()
                }
                Wp() && await e.dispatchMessage($.doNotUseMobileUI), await h()
            });
            let h = async () => {
                await Q(3e3);
                let e = await f.shouldAutoStart();
                await f.disableAutoStart(), e && (b(), y({
                    resetCountForReload: !1
                }))
            }, g = () => /with.is/.test(window.location.href) || /with.is\/search/.test(window.location.href) || /with.is\/groups/.test(window.location.href) || /with.is\/?page/.test(window.location.href), _ = L(0), v = async () => {
                let e = r.value.With.fmfmStopRule.stopWhenOverCount,
                    n = await f.getCount() + (t.count - d.value);
                return console.log(`[isReachedFmfmLimit] currentCount = ${n}`), _.value = r.value.With.fmfmStopRule.countLimit - n, e && n > r.value.With.fmfmStopRule.countLimit - 1
            }, y = async (n = {
                resetCountForReload: !0
            }) => {
                await m({
                    withStartUrl: window.location.href
                }), n.resetCountForReload && (await f.resetCount(), await m({
                    withForceReloadStreak: 0
                })), u.value = {
                    start: new Date,
                    count: 0,
                    setting: r.value.With
                }, d.value = t.count, g() || (e.dispatchMessage($.wrongURL.with), T()), ee.value && (e.dispatchMessage($.reachFreeLimit), T()), await v() && T(), s.value = `walk`;
                let i = await p(`withVisited`);
                i?.length && (n.resetCountForReload || i.forEach(e => c.add(e)), await m({
                    withVisited: []
                })), await w(15e3);
                let a = !1,
                    l = !1;
                for (; !o.value;) {
                    if (ee.value) {
                        e.dispatchMessage($.reachFreeLimit);
                        break
                    }
                    if (await v()) break;
                    let n = A();
                    if (n.length > 0) {
                        for (let e of n) {
                            if (o.value || ee.value || await v()) break;
                            if (c.add(k(e)), b(), await E(), await D(e), await t.countup(), l ||= (await m({
                                    withForceReloadStreak: 0
                                }), !0), await Q(1e3), await f.reload()) {
                                a = !0;
                                break
                            }
                        }
                        if (a) break;
                        continue
                    }
                    let r = await C(7);
                    if (console.log(`[with] tryScroll`, {
                            loaded: r
                        }), !(r || o.value)) {
                        if ((await p(`withForceReloadStreak`) ?? 0) < 2) {
                            a = !0, await f.forceReload();
                            break
                        }
                        e.dispatchMessage($.canNotFindMoreUser);
                        break
                    }
                }
                await T(), s.value = `stop`, o.value = !1
            }, b = () => {
                let e = [`#splash_container .splash_close-button`, `.dateplan-overlay .dateplan_close-button`, `img[src*="cdn.with.is/assets/campaigns/common/btn_close"]`],
                    t = !1;
                for (let n of e) document.querySelectorAll(n).forEach(e => {
                    e.getClientRects().length !== 0 && (e.click(), t = !0)
                });
                return t && console.log(`[with] ポップアップを閉じました`), t
            };

            function x() {
                return new Promise(e => {
                    let t = () => {
                        window.scrollY === 0 && (window.removeEventListener(`scroll`, t), e(void 0))
                    };
                    window.addEventListener(`scroll`, t), window.scroll({
                        top: 0,
                        behavior: `smooth`
                    }), setTimeout(() => {
                        window.removeEventListener(`scroll`, t), e(void 0)
                    }, 5e3)
                })
            }

            function S() {
                return new Promise(e => {
                    let t = document.body.scrollHeight - window.innerHeight,
                        n = () => {
                            window.scrollY >= t && (window.removeEventListener(`scroll`, n), e(void 0))
                        };
                    window.addEventListener(`scroll`, n), window.scrollY >= t ? (window.removeEventListener(`scroll`, n), e(void 0)) : (window.scroll({
                        top: t,
                        behavior: `smooth`
                    }), setTimeout(() => {
                        window.removeEventListener(`scroll`, n), e(void 0)
                    }, 5e3))
                })
            }
            let C = async (t = 7) => {
                for (let n = 0; n < t; n++) {
                    if (o.value) return !0;
                    if (b(), n == 0 ? window.scrollBy(0, -1e3) : await x(), await Q(1e3), await S(), n == 0) await e.dispatchMessage($.additionalLongWait.with.level1);
                    else {
                        if (await Q(1e3), A().length > 0) return !0;
                        await e.dispatchMessage($.additionalLongWait.with.level2)
                    }
                    if (A().length > 0) return !0;
                    console.log(`retry scroll count = ${n+1}`)
                }
                return !1
            }, w = async e => {
                let t = Date.now() + e;
                for (; Date.now() < t;) {
                    if (o.value) return !1;
                    if (b(), A().length > 0) return !0;
                    await Q(500)
                }
                return A().length > 0
            }, T = async () => {
                s.value = `wait`, o.value = !0, u.value = {
                    ...u.value,
                    end: new Date,
                    count: t.count - d.value
                }, l.value = !0, setTimeout(() => {
                    l.value = !1
                }, xp)
            }, E = async () => {
                await Ph(Hp(r.value.With.fmfmSpeed?.min ?? .3, r.value.With.fmfmSpeed?.max ?? 1))
            }, D = async e => {
                let t = window.open(e.href + `&#`, `_blank`);
                t && setTimeout(async () => {
                    try {
                        t.closed || t.close()
                    } catch (e) {
                        console.error(`Failed to close the new window:`, e);
                        try {
                            await new Promise(e => setTimeout(e, 100)), t.closed || t.close()
                        } catch (e) {
                            console.error(`Retry failed to close the new window:`, e)
                        }
                    }
                }, 400)
            }, O = () => {
                let e = e => [...Array.from(document.querySelectorAll(e))],
                    t = e(`.is-basic a`);
                return t.length > 0 || (t = e(`a.link-area`), t.length > 0) || (t = e(`.user-card-with-affinities a`)), t
            }, k = e => {
                try {
                    let t = new URL(e.href);
                    return t.origin + t.pathname
                } catch {
                    return (e.href ?? ``).split(`#`)[0]
                }
            }, A = () => {
                let e = new Set;
                return O().filter(t => {
                    let n = k(t);
                    return !n || c.has(n) || e.has(n) ? !1 : (e.add(n), !0)
                })
            }, ee = q(() => !i.value?.isVIP && a.value >= r.value.With.limit);
            return {
                start: y,
                stop: T,
                count: a,
                status: s,
                hasReachedToLimit: ee,
                setting: r,
                stopLatch: l,
                fmfmResult: u,
                startCount: d,
                remainCount: _
            }
        }), Rh = [{
            text: `ライン`,
            singleWord: !1
        }, {
            text: `らいん`,
            singleWord: !1
        }, {
            text: `セフレ`,
            singleWord: !1
        }, {
            text: `セフ`,
            singleWord: !1
        }, {
            text: `カカオ`,
            singleWord: !1
        }, {
            text: `ダウンロード`,
            singleWord: !1
        }, {
            text: `副業`,
            singleWord: !1
        }, {
            text: `無料`,
            singleWord: !1
        }, {
            text: `インスタ`,
            singleWord: !1
        }, {
            text: `Insta`,
            singleWord: !1
        }, {
            text: `ＴＷ`,
            singleWord: !1
        }, {
            text: `ツイッタ`,
            singleWord: !1
        }, {
            text: `ツイッター`,
            singleWord: !1
        }, {
            text: `ツイ`,
            singleWord: !1
        }, {
            text: `Twitter`,
            singleWord: !1
        }, {
            text: `twitter`,
            singleWord: !1
        }, {
            text: `Tw`,
            singleWord: !1
        }, {
            text: `Twi`,
            singleWord: !1
        }, {
            text: `tw`,
            singleWord: !1
        }, {
            text: `twi`,
            singleWord: !1
        }, {
            text: `知的障害`,
            singleWord: !1
        }], {
            setLocalStorage: zh
        } = Kp(), Bh = Us(`tinder`, () => {
            let e = Np(),
                t = Pp(),
                n = Qp(),
                r = xm(),
                {
                    user: i
                } = J(e),
                {
                    count: a
                } = J(n),
                {
                    setting: o
                } = J(r),
                s = L(`stop`),
                c = L(!1),
                l = L(!1),
                u = L(new Date().toISOString()),
                d = L({
                    start: new Date,
                    end: new Date,
                    count: 0
                }),
                f = L(0),
                p = L(0);
            Ir(async () => {
                Wp() && await t.dispatchMessage($.doNotUseMobileUI)
            });
            let m = q(() => o.value.Tinder.autoMessage),
                h = q(() => o.value.Tinder.message),
                g = () => o.value.Tinder.fmfmStopRule.stopWhenOverCount && n.count - f.value > o.value.Tinder.fmfmStopRule.countLimit - 1,
                _ = async (e, t) => {
                    if (t) {
                        let n = window.localStorage.getItem(`TinderWeb/uuid`),
                            r = window.localStorage.getItem(`TinderWeb/APIToken`),
                            i = navigator.userAgent;
                        await Gp(`https://us-central1-fumufumu-extension.cloudfunctions.net/tinder_message?message=${t}`, {
                            method: `GET`,
                            headers: {
                                "F-AUTH-TOKEN": r,
                                "F-DEVICE-ID": n,
                                "F-USER-AGENT": i,
                                "F-TIME": e
                            }
                        })
                    }
                }, v = async () => {
                    let e = window.localStorage.getItem(`TinderWeb/uuid`),
                        t = window.localStorage.getItem(`TinderWeb/APIToken`),
                        n = navigator.userAgent;
                    return await Gp(`https://us-central1-fumufumu-extension.cloudfunctions.net/tinder_message?command=myscore`, {
                        method: `GET`,
                        headers: {
                            "F-AUTH-TOKEN": t,
                            "F-DEVICE-ID": e,
                            "F-USER-AGENT": n,
                            "F-TIME": new Date().toISOString()
                        }
                    })
                }, y = async () => {
                    let e = () => Array.from(document?.querySelectorAll(`.profileCard__card div`)).filter(e => /km 先/.test(e.textContent ?? ``)).pop();
                    S(), await Q(80);
                    let t = e(),
                        n = b(),
                        r = x(),
                        i = parseInt(t?.textContent?.match(/\d*/)?.[0] ?? ``);
                    return C(), await Q(80), {
                        text: n,
                        distance: i,
                        name: r
                    }
                }, b = () => document?.querySelector(`.profileCard__card .BreakWord`)?.textContent ?? ``, x = () => {
                    let e = document?.querySelectorAll(`span[itemprop=name]`)?.[1]?.textContent;
                    return e ||= document?.querySelector(`.profileCard__card h1`)?.textContent ?? ``, e
                }, S = () => {
                    Array.from(document.querySelectorAll(`button`))?.filter(e => /プロフィールを開く/.test(e.textContent ?? ``))?.pop()?.click()
                }, C = () => {
                    Array.from(document.querySelectorAll(`span`))?.filter(e => /戻る/.test(e.textContent ?? ``))?.pop()?.click()
                }, w = (e, t, n) => {
                    let {
                        text: r
                    } = e;
                    if (n.tinderSwipeRule) {
                        let {
                            nopeBot: e
                        } = n.tinderSwipeRule;
                        if (e) {
                            let e = new Intl.Segmenter(`ja`, {
                                granularity: `word`
                            }).segment(r);
                            for (let n of e)
                                if (t.map(e => e.text).includes(n.segment)) return console.log(`NG検知 ${n.segment}`), !0
                        }
                        return !1
                    }
                    return !1
                }, T = async () => {
                    if (!o.value.Tinder.tinderSwipeRule?.nopeBot && !o.value.Tinder.tinderSwipeRule?.nopeOverDistance && !o.value.Tinder.tinderSwipeRule?.nopeRandom) {
                        await ee();
                        return
                    }
                    if (o.value.Tinder.tinderSwipeRule?.nopeRandom && M(o.value.Tinder.tinderSwipeRule?.nopeRandomPercentage ?? 0)) {
                        await j();
                        return
                    }
                    if (!o.value.Tinder.tinderSwipeRule?.nopeBot && !o.value.Tinder.tinderSwipeRule?.nopeOverDistance) {
                        await ee();
                        return
                    }
                    let e = await y();
                    w(e, Rh, o.value.Tinder) ? await j() : await ee()
                }, E = async () => {
                    for (u.value = new Date().toISOString(), d.value = {
                            start: new Date,
                            count: 0
                        }, f.value = n.count, s.value = `walk`, p.value = 0; !c.value;) {
                        if (re.value) {
                            t.dispatchMessage($.reachFreeLimit);
                            break
                        }
                        if (g() || (te(), N(), A())) break;
                        try {
                            await T(), await n.countup(), (n.count - f.value) % 100 == 0 && m.value && _(u.value, h.value).then(e => {
                                console.log(e)
                            })
                        } catch {
                            if (c.value) break;
                            p.value++, t.dispatchMessage($.failSwipe), p.value > 3 && (await zh({
                                tinderAutoStart: !0
                            }), await zh({
                                tinderIsExplorer: D()
                            }), await zh({
                                tinderExplorerTitle: O()
                            }), o.value.Tinder.autoReload && Ih())
                        }
                        await Ph(Hp(o.value.Tinder.fmfmSpeed?.min ?? .5, o.value.Tinder.fmfmSpeed?.max ?? .9), `white`)
                    }
                    await k(), s.value = `stop`, c.value = !1
                }, D = () => /explore/.test(location.href), O = () => document.querySelector(`main nav h2`)?.textContent ?? ``, k = async () => {
                    s.value = `wait`, c.value = !0, l.value = !0, m.value && _(u.value, h.value).then(e => {
                        console.log(e)
                    });
                    let e = n.count - f.value;
                    d.value = {
                        ...d.value,
                        end: new Date,
                        count: e,
                        setting: o.value.Tinder
                    }, setTimeout(() => {
                        l.value = !1
                    }, xp)
                }, A = () => document.querySelector(`div [data-testid=dialog-out-of-likes]`) != null, ee = async () => {
                    let e = () => [...document.querySelectorAll(`span`)].find(e => e.textContent.trim() === `Like`)?.parentElement,
                        t = e();
                    if (t || (t = e(), t || (console.log(`遷移ボタン待機 1000ms`), await Q(1e3), t = e(), t ||= (console.log(`遷移ボタン待機 2000ms`), await Q(2e3), e()))), !t) throw `読み込み失敗`;
                    t?.click()
                }, j = async () => {
                    let e = () => [...document.querySelectorAll(`span`)].find(e => e.textContent.trim() === `Nope`)?.parentElement,
                        t = e();
                    if (t || (t = e(), t || (console.log(`遷移ボタン待機 1000ms`), await Q(1e3), t = e(), t ||= (console.log(`遷移ボタン待機 2000ms`), await Q(2e3), e()))), !t) throw `読み込み失敗`;
                    t?.click()
                }, M = e => Math.floor(Math.random() * 101) < e, te = () => {
                    Array.from(document.querySelectorAll(`div`)).filter(e => /結構です/.test(e?.textContent ?? ``))?.pop()?.click(), (document?.querySelector(`.modal-zoom-in`))?.click(), /explore/.test(location.href) || ((document?.querySelector(`a[aria-current*=page]`))?.click(), document.querySelector(`button.close`)?.click()), ne()
                }, N = () => {
                    document?.querySelector(`div[data-testid="dialog"]`)?.parentElement?.click(), document?.querySelector(`div[role='dialog']`)?.remove()
                }, ne = () => {
                    let e = Array.from(document.querySelectorAll(`div[role=dialog] span`)),
                        t = e?.map(e => e?.textContent);
                    if (t.length > 0) {
                        let n = t.indexOf(`結構です`);
                        n !== void 0 && e[n]?.click()
                    }
                }, re = q(() => !i.value?.isVIP && a.value >= o.value.Tinder.limit);
            return {
                start: E,
                stop: k,
                fetchScore: v,
                count: a,
                status: s,
                hasReachedToLimit: re,
                setting: o,
                stopLatch: l,
                fmfmResult: d,
                startCount: f
            }
        }), Vh = `tokareAutoStart`, Hh = `tokareRunCarry`, Uh = `tokareVisited`, Wh = `tokareForceReloadStreak`, Gh = 2, Kh = 4e4, qh = Us(`tokare`, () => {
            let e = Pp(),
                t = Qp(),
                {
                    setting: n
                } = J(xm()),
                {
                    count: r
                } = J(t),
                {
                    user: i
                } = J(Np()),
                a = L(!1),
                o = L(`stop`),
                {
                    getLocalStorage: s,
                    setLocalStorage: c
                } = Kp(),
                l = new Set,
                u = L(!1),
                d = L(null),
                f, p = (e, t) => {
                    clearTimeout(f), d.value = e, e && t && (f = setTimeout(() => d.value = null, t))
                },
                m = () => p(null),
                h = L({
                    start: new Date,
                    end: new Date,
                    count: 0
                }),
                g = L(0),
                _ = () => /tokyo-calendar-date.jp\/search/.test(window.location.href),
                v = () => n.value.Tokare.fmfmStopRule.stopWhenOverCount && t.count - g.value > n.value.Tokare.fmfmStopRule.countLimit - 1,
                y = () => n.value.Tokare.tokareFmfmRule?.autoLike,
                b = async (n = {
                    resume: !1
                }) => {
                    if (g.value = t.count, n.resume) {
                        let e = await s(Hh) ?? 0;
                        g.value = t.count - e, (await s(Uh) ?? []).forEach(e => l.add(e)), p({
                            kind: `info`,
                            text: `続きから再開しました`,
                            sub: `この回は${e}人まで済んでいます`
                        }, 5e3)
                    } else m(), l.clear(), await c({
                        [Wh]: 0
                    });
                    await c({
                        [Hh]: 0,
                        [Uh]: []
                    }), _() || (e.dispatchMessage($.canNotFindMoreUser), p({
                        kind: `done`,
                        text: `検索結果の画面で開始してください`,
                        sub: `「さがす」の一覧を開いてから開始ボタンを押します`
                    }), O()), v() && (e.dispatchMessage($.reachFreeLimit), O()), te.value && (e.dispatchMessage($.reachFreeLimit), O()), o.value = `walk`, await C(15e3);
                    let r = !1;
                    for (; !a.value;) {
                        if (te.value) {
                            e.dispatchMessage($.reachFreeLimit);
                            break
                        }
                        if (v()) break;
                        let n = j();
                        if (n.length > 0) {
                            for (let e of n) {
                                if (a.value || v() || te.value) break;
                                l.add(ee(e)), A(e), await Q(500), y() && await E(), await t.countup(), r ||= (await c({
                                    [Wh]: 0
                                }), !0), await k()
                            }
                            D();
                            continue
                        }
                        if (await x()) continue;
                        if (a.value) break;
                        let i = await s(Wh) ?? 0;
                        if (i < Gh) {
                            await w(i);
                            return
                        }
                        e.dispatchMessage($.canNotFindMoreUser), p({
                            kind: `done`,
                            text: `検索結果の最後まで足あとをつけました`,
                            sub: `検索条件を広げると、さらに続けられます`
                        });
                        break
                    }
                    o.value = `stop`, a.value = !1
                }, x = async () => {
                    let e = Date.now(),
                        t = e + Kh,
                        n = !0;
                    try {
                        for (; Date.now() < t;) {
                            if (a.value) return !1;
                            if (!n) {
                                let t = Math.round((Date.now() - e) / 1e3);
                                p({
                                    kind: `wait`,
                                    text: `次のお相手を読み込んでいます`,
                                    sub: `正常に動いています。東カレの応答待ち（${t}秒・最大${Kh/1e3}秒）`
                                })
                            }
                            if (D(), n || !S() ? (await Up(n ? 4e3 : 2e3), n = !1) : await Q(2e3), j().length > 0) return !0
                        }
                        return j().length > 0
                    } finally {
                        d.value?.kind === `wait` && m()
                    }
                }, S = () => Array.from(document.querySelectorAll(`#matchableUsers [class*=spinner]`)).some(e => e.getClientRects().length > 0), C = async e => {
                    let t = Date.now() + e;
                    for (; Date.now() < t;) {
                        if (a.value) return !1;
                        if (j().length > 0) return !0;
                        await Q(500)
                    }
                    return !1
                }, w = async e => {
                    await c({
                        [Vh]: !0,
                        [Wh]: e + 1,
                        [Hh]: t.count - g.value,
                        [Uh]: Array.from(l).slice(-5e3)
                    }), p({
                        kind: `wait`,
                        text: `ページを読み込み直して、続きから再開します`,
                        sub: `そのままお待ちください。足あとをつけた人には付け直しません`
                    }), await Q(3e3), location.reload()
                }, T = async () => {
                    (await s(Vh) ?? !1) && (await c({
                        [Vh]: !1
                    }), o.value == `stop` && b({
                        resume: !0
                    }))
                }, E = async () => {
                    Array.from(document.querySelectorAll(`#user_buttons a`))?.filter(e => /いいね/.test(e.textContent ?? ``))?.pop()?.click(), await Q(200)
                }, D = () => {
                    document.querySelector(`.hmenu_close`)?.click()
                }, O = async () => {
                    d.value?.kind !== `done` && m(), o.value = `wait`, a.value = !0, u.value = !0, setTimeout(() => {
                        u.value = !1
                    }, xp)
                }, k = async () => {
                    let e = Hp(n.value.Tokare.fmfmSpeed?.min ?? 1, n.value.Tokare.fmfmSpeed?.max ?? 10),
                        t = document.createElement(`div`);
                    t.setAttribute(`style`, `position:absolute; bottom:30px; right:0px; color:white; font-size:18px; z-index: 20000`), t.textContent = `${e/1e3}秒待機中...`, document.body.insertAdjacentElement(`afterbegin`, t), await Q(e), document.body.removeChild(t)
                }, A = e => {
                    e.click()
                }, ee = e => {
                    let t = (e.closest(`a`)?.getAttribute(`onclick`) ?? ``).match(/profile_open\((\d+)\)/);
                    return t ? t[1] : e.getAttribute(`data-original`) ?? ``
                }, j = () => {
                    let e = new Set;
                    return M().filter(t => {
                        let n = ee(t);
                        return !n || l.has(n) || e.has(n) ? !1 : (e.add(n), !0)
                    })
                }, M = () => (e => [...Array.from(document.querySelectorAll(e))])(`.user_img`), te = q(() => !i.value?.isVIP && r.value >= 50);
            return {
                start: b,
                stop: O,
                count: r,
                status: o,
                hasReachedToLimit: te,
                setting: n,
                stopLatch: u,
                fmfmResult: h,
                startCount: g,
                resumeIfNeeded: T,
                notice: d,
                clearNotice: m
            }
        }), Jh = {
            class: `tour__head`
        }, Yh = {
            class: `tour__step`
        }, Xh = {
            class: `tour__title`
        }, Zh = {
            class: `tour__text`
        }, Qh = {
            key: 0,
            class: `tour__rec`
        }, $h = {
            key: 1,
            class: `tour__note`
        }, eg = {
            class: `tour__nav`
        }, tg = [`disabled`], ng = 260, rg = `data-fmfm-setting-tour`, ig = hp(xr({
            __name: `SettingTour`,
            props: {
                items: {},
                isVip: {
                    type: Boolean
                }
            },
            emits: [`finish`, `quit`],
            setup(e, {
                emit: t
            }) {
                let n = e,
                    r = t,
                    i = L(!1),
                    a = L(null),
                    o = L(null),
                    s = L(!1),
                    c = L(0),
                    l = () => Array.from(document.querySelectorAll(`.fmfm-setting .setting-block`)),
                    u = e => l().find(t => {
                        let n = t.querySelector(`.setting-title`)?.textContent ?? ``;
                        return e.match.some(e => n.includes(e))
                    }),
                    d = q(() => i.value ? n.items.filter(e => !!u(e)) : n.items),
                    f = q(() => d.value[c.value]),
                    p = q(() => s.value ? `done` : i.value ? `item` : `open`),
                    m = q(() => p.value === `item` ? `${c.value+1} / ${d.value.length}` : ``),
                    h = () => {
                        let e = document.querySelector(`.fmfm-setting`);
                        i.value = !!e, a.value = e?.getBoundingClientRect() ?? null, p.value === `open` ? o.value = document.querySelector(`#fmfmview #setting p`)?.getBoundingClientRect() ?? null : p.value === `item` && f.value ? o.value = u(f.value)?.getBoundingClientRect() ?? null : o.value = null
                    },
                    g = () => {
                        let e = f.value && u(f.value),
                            t = e?.parentElement;
                        if (!e || !t) return;
                        let n = e.getBoundingClientRect().top - t.getBoundingClientRect().top - 12;
                        t.scrollTo({
                            top: t.scrollTop + n,
                            behavior: `smooth`
                        })
                    };
                z(i, e => {
                    e && (c.value = 0, setTimeout(g, 50))
                });
                let _ = () => {
                        document.querySelector(`#fmfmview #setting p`)?.click()
                    },
                    v = e => {
                        let t = c.value + e;
                        t < 0 || (t >= d.value.length ? (s.value = !0, document.querySelector(`.fmfm-setting__foot`)?.click()) : (c.value = t, setTimeout(g, 0)))
                    },
                    y = q(() => {
                        let e = a.value,
                            t = o.value;
                        if (p.value === `item` && e) {
                            let n = `${Math.max(12,Math.min(window.innerHeight-260,t?.top??e.top))}px`;
                            if (e.left >= 288) return {
                                top: n,
                                left: `${e.left-ng-16}px`
                            };
                            if (window.innerWidth - e.right >= 288) return {
                                top: n,
                                left: `${e.right+16}px`
                            };
                            let r = `${Math.max(8,(window.innerWidth-ng)/2)}px`;
                            return (t ? t.top + t.height / 2 : 0) > window.innerHeight / 2 ? {
                                top: `12px`,
                                left: r
                            } : {
                                bottom: `12px`,
                                left: r
                            }
                        }
                        let n = document.querySelector(`#fmfmview`)?.getBoundingClientRect();
                        return n && n.left > 284 ? {
                            top: `${Math.max(12,n.top)}px`,
                            left: `${n.left-ng-16}px`
                        } : {
                            top: `72px`,
                            right: `240px`
                        }
                    }),
                    b = q(() => {
                        let e = o.value;
                        if (!e || e.width === 0) return null;
                        let t = p.value === `item` ? 6 : 8;
                        return {
                            top: `${e.top-t}px`,
                            left: `${e.left-t}px`,
                            width: `${e.width+t*2}px`,
                            height: `${e.height+t*2}px`
                        }
                    }),
                    x = null;
                return Ir(() => {
                    document.documentElement.setAttribute(rg, ``), h(), x = setInterval(h, 250), window.addEventListener(`resize`, h)
                }), zr(() => {
                    document.documentElement.removeAttribute(rg), x && clearInterval(x), window.removeEventListener(`resize`, h)
                }), (t, n) => (V(), H(B, null, [U(`div`, {
                    class: `tour`,
                    style: se(y.value)
                }, [U(`div`, Jh, [n[4] ||= U(`span`, {
                    class: `tour__badge`
                }, `使い方ガイド`, -1), U(`span`, Yh, `便利な設定 ` + F(m.value), 1), U(`button`, {
                    class: `tour__close`,
                    title: `ガイドを閉じる`,
                    onClick: n[0] ||= e => r(`quit`)
                }, `×`)]), p.value === `open` ? (V(), H(B, {
                    key: 0
                }, [n[5] ||= U(`p`, {
                    class: `tour__title`
                }, `⚙ 設定を開いてみよう`, -1), n[6] ||= U(`p`, {
                    class: `tour__text`
                }, `パネルの「設定」から、動き方を変えられます`, -1), U(`button`, {
                    class: `tour__primary`,
                    onClick: _
                }, `設定を開く`)], 64)) : p.value === `item` && f.value ? (V(), H(B, {
                    key: 1
                }, [U(`p`, Xh, F(f.value.title), 1), U(`p`, Zh, F(f.value.text), 1), f.value.rec ? (V(), H(`span`, Qh, F(f.value.rec), 1)) : K(``, !0), !e.isVip && c.value === 0 ? (V(), H(`p`, $h, `👑 設定は有料プランの機能です`)) : K(``, !0), U(`div`, eg, [U(`button`, {
                    class: `tour__ghost`,
                    disabled: c.value === 0,
                    onClick: n[1] ||= e => v(-1)
                }, `戻る`, 8, tg), U(`button`, {
                    class: `tour__primary tour__primary--inline`,
                    onClick: n[2] ||= e => v(1)
                }, F(c.value === d.value.length - 1 ? `閉じて次へ` : `次へ`), 1)])], 64)) : p.value === `done` ? (V(), H(B, {
                    key: 2
                }, [n[7] ||= U(`p`, {
                    class: `tour__title`
                }, `🎉 設定の見方はバッチリ！`, -1), n[8] ||= U(`p`, {
                    class: `tour__text`
                }, `いつでもパネルの「設定」から変えられるよ`, -1), U(`button`, {
                    class: `tour__primary`,
                    onClick: n[3] ||= e => r(`finish`)
                }, `次へ：結果が出る1日の人数`), n[9] ||= U(`p`, {
                    class: `tour__remain`
                }, `あと1ステップで完了`, -1)], 64)) : K(``, !0)], 4), b.value ? (V(), H(`div`, {
                    key: 0,
                    class: P([`tour__ring`, {
                        "tour__ring--box": p.value === `item`
                    }]),
                    style: se(b.value)
                }, null, 6)) : K(``, !0)], 64))
            }
        }), [
            [`__scopeId`, `data-v-842cd1ed`]
        ]), ag = `onboarding`, og = () => ({
            step: `welcome`,
            startedAt: new Date().toISOString()
        });
    async function sg() {
        return (await chrome.storage.local.get(ag))[ag]
    }
    async function cg(e) {
        let t = {
            ...await sg() ?? og(),
            ...e
        };
        return await chrome.storage.local.set({
            [ag]: t
        }), t
    }
    var lg = {
        Pairs: {
            name: `Pairs`,
            verb: `足あと`,
            pageLabel: `検索画面`,
            searchUrl: `https://pairs.lv/search/all`,
            isRunnablePath: e => /^\/search\/(all|group|pickup)/.test(e) || /^\/mytag\/view/.test(e),
            dailyGoal: 1e3,
            goalNote: `多くても 3,000人 まで（それ以上はBOT判定のリスク）`,
            reaction: `反応は数時間〜翌日に届くよ`,
            tip: `並び順は「ログインが新しい順」がおすすめ`,
            speed: {
                min: .5,
                max: 1.5
            },
            extra: {
                kind: `reload`,
                every: 400
            }
        },
        With: {
            name: `with`,
            verb: `足あと`,
            pageLabel: `検索画面`,
            searchUrl: `https://with.is/search`,
            isRunnablePath: e => /^\/(search|groups)(\/|$|\?)/.test(e),
            dailyGoal: 1e3,
            goalNote: `多くても 3,000人 まで（それ以上はBOT判定のリスク）`,
            reaction: `反応は数時間〜翌日に届くよ`,
            tip: `並び順は「ログインが新しい順」がおすすめ`,
            speed: {
                min: .5,
                max: 1
            },
            extra: {
                kind: `reload`,
                every: 500
            }
        },
        Tinder: {
            name: `Tinder`,
            verb: `スワイプ`,
            pageLabel: `スワイプ画面`,
            searchUrl: `https://tinder.com/app/recs`,
            isRunnablePath: e => /^\/app\/(recs|explore)(\/|$)/.test(e),
            dailyGoal: 3e3,
            goalNote: `Tinder側のいいね上限に達すると自動で止まります`,
            reaction: `マッチすると通知が届くよ`,
            speed: {
                min: .5,
                max: 1
            },
            extra: {
                kind: `message`
            }
        },
        Tokare: {
            name: `東カレ`,
            verb: `足あと`,
            pageLabel: `検索画面`,
            searchUrl: `https://tokyo-calendar-date.jp/search`,
            isRunnablePath: e => /^\/search(\/|$)/.test(e),
            dailyGoal: 1e3,
            goalNote: `無理なく毎日続けられる人数がおすすめ`,
            reaction: `反応は数時間〜翌日に届くよ`,
            speed: {
                min: 1,
                max: 10
            },
            extra: {
                kind: `like`
            },
            needsMobileView: !0
        }
    };

    function ug(e, t) {
        return e.hasStarted && (e.sessionCount >= 10 || e.status === `stop` && e.sessionCount > 0) ? `finished` : e.status === `walk` || e.status === `wait` ? `running` : e.needsMobileView ? `mobile` : e.isAuthenticated ? e.isAppLoggedOut ? `appLogin` : t(e.pathname) ? e.hasReachedLimit ? `limit` : `press` : `page` : `login`
    }
    var dg = `決めた人数ごとに画面を読み込み直して、今ログインしている人に足あとを届けます`,
        fg = (e, t, n = dg) => [{
            match: [`足あと速度`],
            title: `足あと速度`,
            text: `速さをランダムにばらつかせて、人間らしく動かします`,
            rec: `おすすめ ${e}`
        }, {
            match: [`止める条件`],
            title: `止める条件`,
            text: `決めた人数で自動でストップします`,
            rec: `おすすめ 1日1,000人`
        }, {
            match: [`定期的なリロード`, `その他`],
            title: `定期的なリロード`,
            text: n,
            rec: `おすすめ ${t}人ごと`
        }],
        pg = {
            Pairs: fg(`0.5〜1.5秒`, 400, `数百人を超えると重くなるので、決めた人数ごとに読み込み直して軽い状態で再開します。新しくログインした人にも足あとが届きます`),
            With: fg(`0.5〜1秒`, 500),
            Tinder: [{
                match: [`スワイプ速度`],
                title: `スワイプ速度`,
                text: `速さをランダムにばらつかせて、人間らしく動かします`,
                rec: `おすすめ 0.5〜1秒`
            }, {
                match: [`止める条件`],
                title: `止める条件`,
                text: `決めた人数で自動でストップします`,
                rec: `おすすめ 1日3,000人`
            }, {
                match: [`スワイプ条件`],
                title: `スワイプ条件`,
                text: `ときどきBad（左スワイプ）を混ぜたり、業者っぽい相手を避けたりできます`
            }, {
                match: [`自動メッセージ`],
                title: `自動メッセージ`,
                text: `マッチした相手に、最初のひと言を自動で送れます`
            }, {
                match: [`その他`],
                title: `自動リロード`,
                text: `人が見つからないとき、画面を読み込み直して続けます`
            }],
            Tokare: [{
                match: [`足あと速度`],
                title: `足あと速度`,
                text: `速さをランダムにばらつかせて、人間らしく動かします`,
                rec: `おすすめ 1〜10秒`
            }, {
                match: [`止める条件`],
                title: `止める条件`,
                text: `決めた人数で自動でストップします`,
                rec: `おすすめ 1日1,000人`
            }, {
                match: [`その他`],
                title: `自動いいね`,
                text: `足あとと一緒に「いいね」も自動で送れます`
            }]
        },
        mg = e => !!pg[e]?.length;

    function hg(e) {
        if (/(^|\.)pairs\.lv$/.test(e)) return `Pairs`;
        if (/(^|\.)with\.is$/.test(e)) return `With`;
        if (/(^|\.)tinder\.com$/.test(e)) return `Tinder`;
        if (/(^|\.)tokyo-calendar-date\.jp$/.test(e)) return `Tokare`
    }
    var gg = {
            class: `fmfm-coach__head`
        },
        _g = {
            class: `fmfm-coach__step`
        },
        vg = {
            key: 2,
            class: `fmfm-coach__title`
        },
        yg = {
            class: `fmfm-coach__title`
        },
        bg = {
            class: `fmfm-coach__title`
        },
        xg = {
            class: `fmfm-coach__text`
        },
        Sg = {
            key: 0,
            class: `fmfm-coach__tip`
        },
        Cg = {
            class: `fmfm-coach__title`
        },
        wg = {
            class: `fmfm-coach__progress`
        },
        Tg = {
            class: `fmfm-coach__count`
        },
        Eg = {
            class: `fmfm-coach__text`
        },
        Dg = {
            class: `fmfm-coach__title`
        },
        Og = {
            class: `fmfm-coach__text`
        },
        kg = 260,
        Ag = hp(xr({
            __name: `TutorialCoach`,
            props: {
                app: {},
                needsMobileView: {
                    type: Boolean
                }
            },
            setup(e) {
                let t = e,
                    n = `url("${vh(`src/assets/foot.png`)}")`,
                    r = {
                        WebkitMaskImage: n,
                        maskImage: n
                    },
                    i = lg[t.app],
                    {
                        isAuthenticated: a,
                        user: o
                    } = J(Np()),
                    {
                        count: s
                    } = J(Qp()),
                    c = t.app === `With` ? Lh() : t.app === `Tinder` ? Bh() : t.app === `Tokare` ? qh() : Fh(),
                    {
                        status: l,
                        startCount: u,
                        hasReachedToLimit: d
                    } = J(c),
                    {
                        setting: f
                    } = J(xm()),
                    p = q(() => t.app === `Tokare` ? 50 : f.value[t.app].limit),
                    m = L(),
                    h = q(() => !!m.value?.coaching && m.value.app === t.app),
                    g = L(!1),
                    _ = L(0);
                z(l, e => {
                    e === `walk` && (g.value = !0)
                }), z([s, l], () => {
                    g.value && (_.value = Math.max(0, s.value - u.value))
                });
                let v = L(location.pathname),
                    y = L(!1),
                    b = L(null),
                    x = L(null),
                    S = () => {
                        O.value = window.innerWidth, v.value = location.pathname, y.value = t.app === `With` ? location.pathname.startsWith(`/welcome`) || !!document.querySelector(`a[href*="action_type=sign_in"]`) : t.app === `Tinder` ? !location.pathname.startsWith(`/app`) : t.app === `Tokare` ? /login/.test(location.href) || !!document.querySelector(`.login_btn`) : !!document.querySelector(`a[href*=login]`), b.value = document.querySelector(`#fmfmview`)?.getBoundingClientRect() ?? null, x.value = document.querySelector(`#fmfmview .fmfmview__contents--operation img`)?.getBoundingClientRect() ?? null
                    },
                    C = q(() => ug({
                        isAuthenticated: a.value,
                        needsMobileView: !!t.needsMobileView,
                        isAppLoggedOut: y.value,
                        pathname: v.value,
                        status: l.value,
                        sessionCount: _.value,
                        hasStarted: g.value,
                        hasReachedLimit: d.value
                    }, i.isRunnablePath)),
                    w = q(() => C.value === `running` || C.value === `finished` ? 3 : C.value === `press` || C.value === `limit` ? 2 : 1),
                    T = Pp(),
                    E = L(!1);
                z(_, e => {
                    h.value && !E.value && l.value === `walk` && e >= 10 && (E.value = !0, T.stopWaiting(), c.stop())
                });
                let D = q(() => Math.min(100, _.value / 10 * 100));
                z(C, (e, n) => {
                    h.value && e && e !== n && Ap(`coach_step`, {
                        step: String(e)
                    }, t.app)
                }), z(C, async e => {
                    e === `finished` && !m.value?.firstRun && (m.value = await cg({
                        firstRun: {
                            count: _.value,
                            finishedAt: new Date().toISOString()
                        }
                    }))
                });
                let O = L(window.innerWidth),
                    k = q(() => O.value < 600),
                    A = q(() => {
                        if (k.value) return {
                            left: `8px`,
                            right: `8px`,
                            bottom: `8px`,
                            width: `auto`
                        };
                        let e = b.value;
                        return e ? e.left > 284 ? {
                            top: `${Math.max(12,e.top)}px`,
                            left: `${e.left-kg-16}px`
                        } : {
                            top: `${e.bottom+56}px`,
                            left: `${Math.max(12,e.right-kg)}px`
                        } : {
                            top: `72px`,
                            right: `240px`
                        }
                    }),
                    ee = q(() => {
                        let e = x.value;
                        return !e || e.width === 0 ? null : {
                            top: `${e.top-8}px`,
                            left: `${e.left-8}px`,
                            width: `${e.width+16}px`,
                            height: `${e.height+16}px`
                        }
                    }),
                    j = () => {
                        location.href = i.searchUrl
                    },
                    M = async () => {
                        m.value = await cg({
                            coaching: !1,
                            step: `setting`
                        }), await Tp({
                            type: `onboarding/openGuide`
                        })
                    }, te = pg[t.app] ?? [], N = q(() => h.value && m.value?.tour === `setting` && a.value && !y.value && !t.needsMobileView), ne = async () => {
                        m.value = await cg({
                            step: `setting`,
                            tour: `setting`
                        })
                    }, re = async () => {
                        Ap(`tour_complete`, {}, t.app), m.value = await cg({
                            coaching: !1,
                            tour: void 0,
                            step: `habit`
                        }), await Tp({
                            type: `onboarding/openGuide`
                        })
                    }, ie = async () => {
                        m.value = await cg({
                            coaching: !1,
                            tour: void 0
                        })
                    }, ae = null, oe = (e, t) => {
                        t === `local` && e.onboarding && (m.value = e[ag].newValue)
                    };
                return Ir(async () => {
                    m.value = await sg(), S(), ae = setInterval(S, 500), window.addEventListener(`resize`, S), chrome.storage.onChanged.addListener(oe)
                }), zr(() => {
                    ae && clearInterval(ae), window.removeEventListener(`resize`, S), chrome.storage.onChanged.removeListener(oe)
                }), (e, n) => (V(), H(B, null, [N.value ? (V(), xa(ig, {
                    key: 0,
                    items: R(te),
                    "is-vip": !!R(o)?.isVIP || !!R(i).free,
                    onFinish: re,
                    onQuit: ie
                }, null, 8, [`items`, `is-vip`])) : h.value ? (V(), H(`div`, {
                    key: 1,
                    class: P([`fmfm-coach`, {
                        "fmfm-coach--compact": k.value
                    }]),
                    style: se(A.value)
                }, [U(`div`, gg, [n[1] ||= U(`span`, {
                    class: `fmfm-coach__badge`
                }, `使い方ガイド`, -1), U(`span`, _g, F(w.value) + ` / 3`, 1), U(`button`, {
                    class: `fmfm-coach__close`,
                    title: `ガイドを閉じる`,
                    onClick: ie
                }, `×`)]), C.value === `mobile` ? (V(), H(B, {
                    key: 0
                }, [n[2] ||= U(`p`, {
                    class: `fmfm-coach__title`
                }, `まずはスマホ表示に切り替えよう`, -1), n[3] ||= U(`p`, {
                    class: `fmfm-coach__text`
                }, `画像の手順で切り替えて、ページを再読み込みしてね`, -1), n[4] ||= U(`p`, {
                    class: `fmfm-coach__tip`
                }, `💡 東カレはスマホ表示でだけ動きます`, -1)], 64)) : C.value === `login` ? (V(), H(B, {
                    key: 1
                }, [n[5] ||= U(`p`, {
                    class: `fmfm-coach__title`
                }, `まずはログイン`, -1), n[6] ||= U(`p`, {
                    class: `fmfm-coach__text`
                }, `👉「Googleで続行」を押してね`, -1)], 64)) : C.value === `appLogin` ? (V(), H(`p`, vg, F(R(i).name) + `にログインしてね`, 1)) : C.value === `page` ? (V(), H(B, {
                    key: 3
                }, [U(`p`, yg, F(R(i).pageLabel) + `へ移動しよう`, 1), U(`button`, {
                    class: `fmfm-coach__primary`,
                    onClick: j
                }, F(R(i).pageLabel) + `へ`, 1)], 64)) : C.value === `limit` ? (V(), H(B, {
                    key: 4
                }, [U(`p`, bg, `今日の無料枠（` + F(p.value) + `人）は終了`, 1), n[7] ||= U(`p`, {
                    class: `fmfm-coach__text`
                }, `明日また試してね`, -1), U(`button`, {
                    class: `fmfm-coach__primary`,
                    onClick: M
                }, `ガイドに戻る`)], 64)) : C.value === `press` ? (V(), H(B, {
                    key: 5
                }, [U(`p`, {
                    class: `fmfm-coach__title`
                }, [U(`span`, {
                    class: `fmfm-coach__paw`,
                    style: r,
                    role: `img`,
                    "aria-label": `足あと`
                }), n[8] ||= G(` ボタンを押してスタート！ `, -1)]), U(`p`, xg, `まずは` + F(R(10)) + `人（自動で止まります）`, 1), R(i).tip ? (V(), H(`p`, Sg, `💡 ` + F(R(i).tip), 1)) : K(``, !0)], 64)) : C.value === `running` ? (V(), H(B, {
                    key: 6
                }, [U(`p`, Cg, `自動で` + F(R(i).verb) + `中…`, 1), U(`div`, wg, [U(`div`, {
                    class: `fmfm-coach__bar`,
                    style: se({
                        width: `${D.value}%`
                    })
                }, null, 4)]), U(`p`, Tg, [U(`b`, null, F(Math.min(_.value, R(10))), 1), G(` / ` + F(R(10)) + ` 人 `, 1)]), U(`p`, Eg, F(R(10)) + `人で自動で止まるよ`, 1)], 64)) : C.value === `finished` ? (V(), H(B, {
                    key: 7
                }, [U(`p`, Dg, `🎉 ` + F(_.value) + `人に` + F(R(i).verb) + `完了！`, 1), U(`p`, Og, F(R(i).reaction), 1), U(`button`, {
                    class: `fmfm-coach__primary`,
                    onClick: n[0] ||= e => R(mg)(t.app) ? ne() : M()
                }, ` 次へ：便利な設定 `)], 64)) : K(``, !0)], 6)) : K(``, !0), !N.value && h.value && C.value === `press` && ee.value ? (V(), H(`div`, {
                    key: 2,
                    class: `fmfm-coach__ring`,
                    style: se(ee.value)
                }, null, 4)) : K(``, !0)], 64))
            }
        }), [
            [`__scopeId`, `data-v-5423ffa7`]
        ]),
        jg = {
            key: 0,
            class: `fmfm-reload`
        },
        Mg = hp(xr({
            __name: `ReloadNotice`,
            setup(e) {
                let t = L(!1),
                    n = null;
                Ir(() => {
                    n = setInterval(() => {
                        yh() && (t.value = !0, n && clearInterval(n))
                    }, 3e3)
                }), zr(() => {
                    n && clearInterval(n)
                });
                let r = () => location.reload();
                return (e, n) => t.value ? (V(), H(`div`, jg, [n[0] ||= U(`p`, {
                    class: `fmfm-reload__title`
                }, `ふむふむ君が更新されました`, -1), n[1] ||= U(`p`, {
                    class: `fmfm-reload__text`
                }, `正しく動かすために、ページを再読み込みしてください。`, -1), U(`button`, {
                    class: `fmfm-reload__button`,
                    onClick: r
                }, `ページを再読み込み`)])) : K(``, !0)
            }
        }), [
            [`__scopeId`, `data-v-0b23bc96`]
        ]),
        Ng = hp(xr({
            __name: `Overlay`,
            props: {
                visible: {
                    type: Boolean
                }
            },
            emits: [`click`],
            setup(e, {
                emit: t
            }) {
                let n = e,
                    r = t,
                    i = () => {
                        r(`click`)
                    },
                    a = L(/tokyo-calendar-date/.test(location.href));
                return (e, t) => n.visible ? (V(), H(`div`, {
                    key: 0,
                    onClick: i
                }, [t[1] ||= U(`div`, {
                    class: `fumufumu-overlay`
                }, null, -1), U(`div`, {
                    class: P(`${a.value?`k-top-[28px]`:`k-bottom-[8px]`} k-fixed k-left-[8px] k-bg-white k-z-[20001] k-text-[12px] k-leading-[24px] k-px-[8px] k-py-[4px] k-rounded-[12px] !k-opacity-100`)
                }, [...t[0] ||= [U(`div`, null, `動作中はこのページをPC画面上に表示させたままにしてください。`, -1), U(`div`, null, `ブラウザがバッググランドになると停止してしまうことがあります`, -1)]], 2)])) : K(``, !0)
            }
        }), [
            [`__scopeId`, `data-v-4d2aaf6d`]
        ]),
        Pg = {
            key: 0
        },
        Fg = {
            class: `vip`
        },
        Ig = {
            class: `vip__hero`
        },
        Lg = {
            class: `vip__headline`
        },
        Rg = {
            class: `vip__em`
        },
        zg = {
            class: `vip__body`
        },
        Bg = {
            class: `vip__feats`
        },
        Vg = {
            class: `vip__feat`
        },
        Hg = {
            class: `vip__feat-title`
        },
        Ug = {
            class: `vip__feat`
        },
        Wg = {
            class: `vip__subs`
        },
        Gg = {
            key: 0
        },
        Kg = {
            key: 1
        },
        qg = [`disabled`],
        Jg = hp(xr({
            __name: `OverlayVipBanner`,
            props: {
                visible: {
                    type: Boolean
                },
                fmfmTarget: {},
                source: {}
            },
            emits: [`close`],
            setup(e, {
                emit: t
            }) {
                let {
                    billingBusy: n
                } = J(Np()), r = e;
                z(() => r.visible, e => {
                    e && Ap(`upsell_view`, {
                        source: `vip_banner:${r.source??`unknown`}`
                    }, r.fmfmTarget)
                }, {
                    immediate: !0
                });
                let i = t,
                    a = () => {
                        i(`close`)
                    },
                    o = q(() => r.fmfmTarget == `Tinder` ? `スワイプ` : `足あと`);
                return (e, t) => r.visible ? (V(), H(`div`, Pg, [U(`div`, {
                    class: `fumufumu-overlay`,
                    onClick: a
                }), U(`div`, Fg, [U(`div`, Ig, [U(`button`, {
                    class: `vip__close`,
                    title: `閉じる`,
                    onClick: a
                }, `×`), U(`p`, Lg, [t[1] ||= G(` 1日50人では足りないあなたへ！`, -1), t[2] ||= U(`br`, null, null, -1), t[3] ||= G(` 今日から`, -1), U(`span`, Rg, F(r.fmfmTarget == `Tinder` ? `「スワイプし放題」` : `「足あとつけ放題」`), 1), t[4] ||= G(`で`, -1), t[5] ||= U(`br`, null, null, -1), t[6] ||= G(`マッチ数アップ `, -1)])]), U(`div`, zg, [t[15] ||= ka(`<div class="vip__plan" data-v-7eef4d40><div class="vip__plan-head" data-v-7eef4d40><span class="vip__plan-name" data-v-7eef4d40>👑 有料プラン</span><p class="vip__price" data-v-7eef4d40><span class="vip__yen" data-v-7eef4d40>¥</span>1,188<span class="vip__per" data-v-7eef4d40>/月</span></p></div><span class="vip__free" data-v-7eef4d40>7日以内に解約すれば無料</span></div>`, 1), U(`ul`, Bg, [U(`li`, Vg, [t[8] ||= U(`span`, {
                    class: `vip__check`
                }, `✓`, -1), U(`div`, null, [U(`p`, Hg, F(o.value) + `無制限`, 1), t[7] ||= U(`p`, {
                    class: `vip__feat-text`
                }, `制限なくアプローチでき、マッチの可能性が広がります。`, -1)])]), U(`li`, Ug, [t[14] ||= U(`span`, {
                    class: `vip__check`
                }, `✓`, -1), U(`div`, null, [t[13] ||= U(`p`, {
                    class: `vip__feat-title`
                }, `充実の設定機能`, -1), U(`ul`, Wg, [U(`li`, null, [t[9] ||= U(`span`, null, `⏱`, -1), G(F(o.value) + `を送るスピードを調整可能`, 1)]), U(`li`, null, [t[10] ||= U(`span`, null, `⏹`, -1), G(F(o.value) + `数を指定して自動で実行`, 1)]), r.fmfmTarget == `Tokare` ? (V(), H(`li`, Gg, [...t[11] ||= [U(`span`, null, `♡`, -1), G(`足あとと一緒に「いいね」も自動で送信`, -1)]])) : (V(), H(`li`, Kg, [...t[12] ||= [U(`span`, null, `↻`, -1), G(`画面をリロードしてアクティブな相手に自動アプローチ`, -1)]]))])])])]), U(`button`, {
                    class: `vip__cta`,
                    disabled: R(n),
                    onClick: t[0] ||= e => R(Fp)(`vip_banner:${r.source??`unknown`}`)
                }, F(R(n) ? `決済ページを準備中...` : `有料プランに申し込む`), 9, qg), t[16] ||= U(`p`, {
                    class: `vip__note`
                }, `7日以内に解約すれば料金はかかりません！(初回のお客様限定になります)`, -1)])])])) : K(``, !0)
            }
        }), [
            [`__scopeId`, `data-v-7eef4d40`]
        ]),
        Yg = `fmfmPendingCheckout`,
        Xg = 864e5;
    async function Zg(e = Date.now()) {
        let t = (await chrome.storage.local.get(Yg))[Yg];
        return t ? (await chrome.storage.local.remove(Yg), e - t < Xg) : !1
    }
    var Qg = [{
            id: `app`,
            title: `アプリ攻略編`,
            desc: `いいねが増える`,
            url: `https://note.com/fmfmkun_match/n/nf9cd17370dfb`
        }, {
            id: `message`,
            title: `メッセ攻略編`,
            desc: `メッセージが続く`,
            url: `https://note.com/fmfmkun_match/n/n7289692e7382`
        }, {
            id: `date`,
            title: `デート攻略編`,
            desc: `次につながる`,
            url: `https://note.com/fmfmkun_match/n/ne98e14416e29`
        }],
        $g = {
            key: 0,
            class: `pw-wrap`
        },
        e_ = {
            class: `pw`,
            role: `dialog`,
            "aria-label": `有料プランへようこそ`
        },
        t_ = {
            class: `pw__hero`
        },
        n_ = {
            class: `pw__lead`
        },
        r_ = {
            key: 0,
            class: `pw__trial`
        },
        i_ = {
            class: `pw__habit`
        },
        a_ = {
            class: `pw__habit-text`
        },
        o_ = {
            class: `pw__weeks`,
            "aria-hidden": `true`
        },
        s_ = {
            class: `pw__bonus`
        },
        c_ = [`href`, `onClick`],
        l_ = {
            class: `pw__bonus-name`
        },
        u_ = {
            class: `pw__bonus-desc`
        },
        d_ = hp(xr({
            __name: `PurchaseWelcome`,
            props: {
                fmfmTarget: {}
            },
            emits: [`open-setting`],
            setup(e, {
                emit: t
            }) {
                let n = e,
                    r = t,
                    {
                        user: i
                    } = J(Np()),
                    a = L(!1),
                    o = e => {
                        Ap(`bonus_note_click`, {
                            article: e,
                            source: `purchase_welcome`
                        }, n.fmfmTarget)
                    },
                    s = q(() => n.fmfmTarget === `Tinder` ? `スワイプ` : `足あと`),
                    c = async () => {
                        !a.value && i.value?.isVIP && await Zg() && (a.value = !0, Ap(`purchase_welcome_view`, {
                            trial: !!i.value?.isTrial
                        }, n.fmfmTarget))
                    };
                Ir(c), z(() => i.value?.isVIP, c);
                let l = () => {
                        a.value = !1
                    },
                    u = () => {
                        a.value = !1, r(`open-setting`)
                    },
                    d = [`#03a9f4`, `#00bcd4`, `#ffc94d`, `#ff7aa8`, `#7cd992`],
                    f = Array.from({
                        length: 18
                    }, (e, t) => ({
                        i: t,
                        x: t * 37 % 100,
                        color: d[t % d.length],
                        delay: t % 6 * .15,
                        r: t * 47 % 360
                    }));
                return (e, t) => a.value ? (V(), H(`div`, $g, [U(`div`, {
                    class: `pw-overlay`,
                    onClick: l
                }), U(`div`, e_, [(V(!0), H(B, null, Xr(R(f), e => (V(), H(`span`, {
                    key: e.i,
                    class: `pw__confetti`,
                    style: se({
                        left: `${e.x}%`,
                        background: e.color,
                        animationDelay: `${e.delay}s`,
                        transform: `rotate(${e.r}deg)`
                    })
                }, null, 4))), 128)), U(`div`, t_, [t[2] ||= U(`p`, {
                    class: `pw__emoji`
                }, `🎉`, -1), t[3] ||= U(`p`, {
                    class: `pw__title`
                }, `有料プランへようこそ！`, -1), U(`p`, n_, [G(F(s.value) + `が`, 1), t[0] ||= U(`b`, null, `無制限`, -1), t[1] ||= G(`になりました`, -1)]), R(i)?.isTrial ? (V(), H(`p`, r_, `7日以内に解約すれば料金はかかりません`)) : K(``, !0)]), U(`div`, i_, [t[5] ||= U(`p`, {
                    class: `pw__habit-title`
                }, `📅 まずは1ヶ月、毎日続けてみよう`, -1), U(`p`, a_, F(s.value) + `の効果は、続けるほど少しずつ表れます。すぐに結果が出なくても、1ヶ月は毎日続けるのがおすすめです。 `, 1), U(`div`, o_, [(V(), H(B, null, Xr(4, e => U(`span`, {
                    key: e,
                    class: P([`pw__week`, {
                        "is-now": e === 1
                    }])
                }, [t[4] ||= U(`i`, null, null, -1), G(F(e) + `週目 `, 1)], 2)), 64))]), t[6] ||= U(`p`, {
                    class: `pw__weeks-note`
                }, `今日がスタート！`, -1)]), U(`div`, s_, [t[8] ||= U(`p`, {
                    class: `pw__bonus-title`
                }, `🎁 有料プランの特典`, -1), t[9] ||= U(`p`, {
                    class: `pw__bonus-text`
                }, `出会いからデートまでの攻略記事3本を読めます。あとからでも、アイコンの左の 🎁 から開けます`, -1), (V(!0), H(B, null, Xr(R(Qg), e => (V(), H(`a`, {
                    key: e.id,
                    class: `pw__bonus-link`,
                    href: e.url,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    onClick: t => o(e.id)
                }, [U(`span`, l_, F(e.title), 1), U(`span`, u_, F(e.desc), 1), t[7] ||= U(`span`, {
                    class: `pw__bonus-arrow`,
                    "aria-hidden": `true`
                }, `›`, -1)], 8, c_))), 128))]), U(`button`, {
                    class: `pw__cta`,
                    onClick: l
                }, `OK、さっそくはじめる`), U(`button`, {
                    class: `pw__sub`,
                    onClick: u
                }, `設定を見る（スピード・止める人数）`)])])) : K(``, !0)
            }
        }), [
            [`__scopeId`, `data-v-27fd2118`]
        ]);

    function f_(e) {
        let {
            app: t,
            status: n,
            count: r,
            hasReachedToLimit: i
        } = e, a = 0, o = 0, s = !1;
        Ir(() => Ap(`panel_view`, {
            path: location.pathname.split(`/`)[1] ?? ``
        }, t)), z(n, (e, n) => {
            if (e === `walk` && n !== `walk`) a = Date.now(), o = r.value, s = !1, Ap(`run_start`, {
                today: r.value
            }, t);
            else if (n === `walk` && e !== `walk`) {
                let e = s ? `manual` : i.value ? `free_limit` : `auto`;
                Ap(`run_stop`, {
                    visited: Math.max(0, r.value - o),
                    sec: Math.round((Date.now() - a) / 1e3),
                    reason: e,
                    today: r.value
                }, t), a = 0
            }
        }), z(i, e => {
            e && Ap(`free_limit_reached`, {
                today: r.value
            }, t)
        });
        let c = () => {
            a &&= (Ap(`run_stop`, {
                visited: Math.max(0, r.value - o),
                sec: Math.round((Date.now() - a) / 1e3),
                reason: `page_leave`,
                today: r.value
            }, t), 0)
        };
        return Ir(() => window.addEventListener(`pagehide`, c)), zr(() => window.removeEventListener(`pagehide`, c)), {
            markManualStop: () => {
                s = !0
            }
        }
    }
    var p_ = xr({
            name: `ChromeExImg`,
            props: {
                filename: {
                    type: String,
                    required: !0
                },
                class: {
                    type: String,
                    required: !1
                }
            },
            computed: {
                url: function() {
                    return vh(`src/assets/${this.$props.filename}`)
                }
            }
        }),
        m_ = [`src`];

    function h_(e, t, n, r, i, a) {
        return V(), H(`img`, {
            src: e.url,
            class: P(`k-w-[200px] ${e.$props.class}`)
        }, null, 10, m_)
    }
    var g_ = hp(p_, [
            [`render`, h_]
        ]),
        __ = {
            key: 0,
            class: `bonus-wrap`
        },
        v_ = {
            class: `bonus`,
            role: `dialog`,
            "aria-label": `有料プランの特典`
        },
        y_ = [`href`, `onClick`],
        b_ = {
            class: `bonus__name`
        },
        x_ = {
            class: `bonus__desc`
        },
        S_ = hp(xr({
            __name: `BonusBox`,
            props: {
                fmfmTarget: {},
                small: {
                    type: Boolean
                }
            },
            setup(e) {
                let t = e,
                    {
                        user: n
                    } = J(Np()),
                    r = L(!1),
                    i = () => {
                        r.value = !r.value, r.value && Ap(`bonus_box_open`, {}, t.fmfmTarget)
                    },
                    a = e => {
                        Ap(`bonus_note_click`, {
                            article: e,
                            source: `bonus_box`
                        }, t.fmfmTarget)
                    };
                return (t, o) => (V(), H(B, null, [R(n)?.isVIP ? (V(), H(`button`, {
                    key: 0,
                    class: P([`bonus-btn`, {
                        "is-small": e.small
                    }]),
                    title: `有料プランの特典`,
                    "aria-label": `有料プランの特典を開く`,
                    onClick: as(i, [`stop`])
                }, [...o[2] ||= [U(`span`, {
                    "aria-hidden": `true`
                }, `🎁`, -1)]], 2)) : K(``, !0), (V(), xa(pr, {
                    to: `body`
                }, [r.value && R(n)?.isVIP ? (V(), H(`div`, __, [U(`div`, {
                    class: `bonus-overlay`,
                    onClick: o[0] ||= e => r.value = !1
                }), U(`div`, v_, [U(`button`, {
                    class: `bonus__close`,
                    title: `閉じる`,
                    onClick: o[1] ||= e => r.value = !1
                }, `×`), o[4] ||= U(`p`, {
                    class: `bonus__emoji`
                }, `🎁`, -1), o[5] ||= U(`p`, {
                    class: `bonus__title`
                }, `有料プランの特典`, -1), o[6] ||= U(`p`, {
                    class: `bonus__text`
                }, `出会いからデートまでの攻略記事3本を読めます`, -1), (V(!0), H(B, null, Xr(R(Qg), e => (V(), H(`a`, {
                    key: e.id,
                    class: `bonus__link`,
                    href: e.url,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    onClick: t => a(e.id)
                }, [U(`span`, b_, F(e.title), 1), U(`span`, x_, F(e.desc), 1), o[3] ||= U(`span`, {
                    class: `bonus__arrow`,
                    "aria-hidden": `true`
                }, `›`, -1)], 8, y_))), 128)), o[7] ||= U(`p`, {
                    class: `bonus__note`
                }, `記事は新しいタブで開きます`, -1)])])) : K(``, !0)]))], 64))
            }
        }), [
            [`__scopeId`, `data-v-35c99ff8`]
        ]);

    function C_(e, t = new Date) {
        let n = new Date(e),
            r = `${n.getMonth()+1}月${n.getDate()}日`;
        return n.getFullYear() === t.getFullYear() ? r : `${n.getFullYear()}年${r}`
    }
    var w_ = {
            class: `k-cursor-grab k-w-full k-h-full k-flex k-rounded-tr-[8px] k-rounded-tl-[8px] k-items-center k-content-center k-border-solid k-border-b-gray-300 k-border-0 k-border-b-[1px] active:k-cursor-grabbing`
        },
        T_ = {
            class: `k-flex-none k-px-[6px] k-gap-[6px] k-flex k-justify-center k-items-center k-cursor-auto`
        },
        E_ = [`title`],
        D_ = [`src`],
        O_ = {
            class: `acct__badge`
        },
        k_ = {
            key: 2,
            class: `menu`
        },
        A_ = {
            class: `menu__user`
        },
        j_ = [`src`],
        M_ = {
            class: `menu__who`
        },
        N_ = {
            class: `menu__name`
        },
        P_ = {
            class: `menu__mail`
        },
        F_ = {
            class: `menu__plan-name`
        },
        I_ = {
            key: 0,
            class: `menu__plan-end menu__plan-end--due`
        },
        L_ = {
            key: 1,
            class: `menu__plan-end`
        },
        R_ = [`disabled`],
        z_ = {
            class: `menu__links`
        },
        B_ = {
            href: `mailto:fu360muro@gmail.com`
        },
        V_ = `basic.png`,
        H_ = hp(xr({
            __name: `AppHeader`,
            props: {
                fmfmTarget: {}
            },
            emits: [`pointerdown`],
            setup(e, {
                emit: t
            }) {
                let n = Np(),
                    {
                        user: r,
                        isAuthenticated: i,
                        billingBusy: a
                    } = J(n),
                    o = L(!1),
                    s = () => {
                        o.value = !o.value, o.value && Ap(`account_menu_open`, {
                            vip: !!r.value?.isVIP
                        })
                    },
                    c = () => {
                        o.value = !1
                    },
                    l = async () => {
                        await Ip(r.value?.isVIP, `account_menu`)
                    }, u = async () => {
                        c(), await n.logout()
                    }, d = q(() => {
                        let e = r.value;
                        return !e?.isVIP || !e.isCancancelAtPeriodEnd || !e.periodEnd ? `` : C_(e.periodEnd)
                    }), f = q(() => r.value?.isVIP ? r.value.isPastDue ? `カードを確認・変更する` : d.value ? `契約内容の確認・再開` : `契約内容の確認・解約` : `有料プランに申し込む`), p = t, m = e => {
                        p(`pointerdown`, e)
                    };
                return (t, n) => {
                    let p = Kr(`fa`);
                    return V(), H(`div`, w_, [U(`div`, {
                        class: `k-flex-1 k-min-w-0 k-flex k-justify-center k-items-center`,
                        onPointerdown: m
                    }, [W(g_, {
                        class: P(`!k-w-full`),
                        filename: V_
                    })], 32), U(`div`, T_, [R(i) ? (V(), xa(S_, {
                        key: 0,
                        "fmfm-target": e.fmfmTarget
                    }, null, 8, [`fmfm-target`])) : K(``, !0), R(i) ? (V(), H(`button`, {
                        key: 1,
                        class: P([`acct`, {
                            "is-vip": R(r)?.isVIP
                        }]),
                        title: R(r)?.isVIP ? `有料プラン（契約内容の確認・解約）` : `無料プラン（有料プランへの申し込み）`,
                        onClick: s
                    }, [U(`img`, {
                        src: R(r)?.profileImage,
                        alt: ``,
                        referrerpolicy: `no-referrer`,
                        class: `acct__img`
                    }, null, 8, D_), U(`span`, O_, F(R(r)?.isVIP ? `PRO` : `FREE`), 1)], 10, E_)) : K(``, !0), o.value ? (V(), H(`div`, k_, [U(`button`, {
                        class: `menu__close`,
                        title: `閉じる`,
                        onClick: c
                    }, `×`), U(`div`, A_, [U(`img`, {
                        src: R(r)?.profileImage,
                        alt: ``,
                        referrerpolicy: `no-referrer`
                    }, null, 8, j_), U(`div`, M_, [U(`p`, N_, F(R(r)?.nickName), 1), U(`p`, P_, F(R(r)?.email), 1)])]), U(`div`, {
                        class: P([`menu__plan`, {
                            "is-vip": R(r)?.isVIP
                        }])
                    }, [n[4] ||= U(`p`, {
                        class: `menu__plan-label`
                    }, `現在のプラン`, -1), U(`p`, F_, F(R(r)?.isVIP ? `👑 有料プラン` : `無料プラン`), 1), R(r)?.isVIP && R(r)?.isPastDue ? (V(), H(`p`, I_, [...n[2] ||= [U(`span`, {
                        class: `menu__plan-end-tag`
                    }, `お支払い待ち`, -1), G(`カードを確認すると、そのまま続けられます `, -1)]])) : K(``, !0), d.value ? (V(), H(`p`, L_, [n[3] ||= U(`span`, {
                        class: `menu__plan-end-tag`
                    }, `解約済み`, -1), G(F(d.value) + `まで使えます `, 1)])) : K(``, !0), U(`button`, {
                        class: P([`menu__billing`, {
                            "is-sub": R(r)?.isVIP
                        }]),
                        disabled: R(a),
                        onClick: l
                    }, F(R(a) ? `準備中...` : f.value), 11, R_)], 2), U(`div`, z_, [U(`a`, B_, [W(p, {
                        class: `menu__icon`,
                        icon: `envelope`
                    }), n[5] ||= G(`メールはこちらへ `, -1)]), U(`button`, {
                        onClick: n[0] ||= e => R(zp)()
                    }, [W(p, {
                        class: `menu__icon`,
                        icon: `twitter`,
                        type: `fab`
                    }), n[6] ||= G(`機能リクエスト @fmfm_kun `, -1)]), U(`button`, {
                        onClick: n[1] ||= e => R(Bp)()
                    }, [W(p, {
                        class: `menu__icon`,
                        icon: `book-open`
                    }), n[7] ||= G(`特定商取引法に基づく表記 `, -1)]), U(`button`, {
                        onClick: u
                    }, [W(p, {
                        class: `menu__icon`,
                        icon: `right-from-bracket`
                    }), n[8] ||= G(`ログアウト `, -1)])])])) : K(``, !0)])])
                }
            }
        }), [
            [`__scopeId`, `data-v-21f9cc45`]
        ]),
        U_ = {
            class: `su`
        },
        W_ = [`disabled`],
        G_ = {
            key: 0,
            class: `su__spin`,
            "aria-hidden": `true`
        },
        K_ = {
            key: 1,
            "aria-hidden": `true`,
            width: `18`,
            height: `18`,
            viewBox: `0 0 18 18`
        },
        q_ = hp(xr({
            __name: `AppStartUp`,
            props: {
                waiting: {
                    type: Boolean
                }
            },
            emits: [`click`],
            setup(e, {
                emit: t
            }) {
                let n = t,
                    r = () => {
                        n(`click`)
                    },
                    i = e;
                return (e, t) => (V(), H(`div`, U_, [t[1] ||= U(`p`, {
                    class: `su__tag`
                }, `あしあと自動化ツール`, -1), t[2] ||= U(`p`, {
                    class: `su__title`
                }, `出会いの確率を高めよう`, -1), U(`button`, {
                    class: `su__btn`,
                    disabled: i.waiting,
                    onClick: r
                }, [i.waiting ? (V(), H(`span`, G_)) : (V(), H(`svg`, K_, [...t[0] ||= [U(`path`, {
                    d: `M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z`,
                    fill: `#4285F4`
                }, null, -1), U(`path`, {
                    d: `M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.18-2.54H1.83v2.07A8 8 0 008.98 17z`,
                    fill: `#34A853`
                }, null, -1), U(`path`, {
                    d: `M4.5 10.52a4.8 4.8 0 010-3.04V5.41H1.83a8 8 0 000 7.18l2.67-2.07z`,
                    fill: `#FBBC05`
                }, null, -1), U(`path`, {
                    d: `M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.83 5.4L4.5 7.49a4.77 4.77 0 014.48-3.3z`,
                    fill: `#EA4335`
                }, null, -1)]])), U(`span`, null, F(i.waiting ? `ログイン中...` : `Googleで続行`), 1)], 8, W_), t[3] ||= U(`p`, {
                    class: `su__note`
                }, [U(`svg`, {
                    "aria-hidden": `true`,
                    width: `10`,
                    height: `10`,
                    viewBox: `0 0 24 24`
                }, [U(`path`, {
                    fill: `currentColor`,
                    d: `M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 1 1 6 0v3H9z`
                })]), G(` 無料・名前とメールのみ使用 `)], -1)]))
            }
        }), [
            [`__scopeId`, `data-v-5b34d924`]
        ]),
        J_ = e => {
            Array.from(document?.querySelectorAll(`#catalog-page section`))?.filter(t => e.test(t?.textContent ?? ``))?.pop()?.click()
        };

    function Y_() {
        let e = L(!1),
            t = L(0),
            n = L(0),
            r = L(window.innerWidth - 230),
            i = L(72),
            a = L(window.innerWidth),
            o = q(() => `top:${i.value}px;left:${r.value}px;`),
            s = r => {
                console.log(`pointerdown`), e.value = !0, t.value = r.offsetX, n.value = r.offsetY, r.preventDefault()
            },
            c = a => {
                e.value && (r.value = a.x - t.value, i.value = a.y - n.value, r.value < 15 && (r.value = 15), r.value + 215 > window.innerWidth && (r.value = window.innerWidth - 215), i.value < 15 && (i.value = 15), i.value + 240 > window.innerHeight && (i.value = window.innerHeight - 240), a.preventDefault())
            },
            l = e => {
                s(e)
            },
            u = t => {
                e.value = !1, t.preventDefault()
            },
            d = () => {
                r.value + 215 > window.innerWidth && (r.value = window.innerWidth - 215), window.innerWidth < 215 && (r.value = 15), Math.abs(r.value - (a.value - 215)) < 1 && (r.value = window.innerWidth - 215), a.value = window.innerWidth
            };
        return Fr(() => {
            document.addEventListener(`pointerup`, u), document.addEventListener(`pointermove`, c), window.addEventListener(`resize`, d)
        }), zr(() => {
            document.removeEventListener(`pointerup`, u), document.removeEventListener(`pointermove`, c), window.removeEventListener(`resize`, d)
        }), {
            style: o,
            drugStart: l
        }
    }

    function X_() {
        let e = L(``);
        return Ir(() => {
            e.value = chrome.runtime.getManifest().version
        }), {
            version: e
        }
    }
    var Z_ = {
            class: `fmfmview--header`
        },
        Q_ = {
            key: 0
        },
        $_ = {
            class: `k-relative k-bg-[#ddf4f5] k-rounded-full k-flex k-justify-center k-items-center k-cursor-pointer`
        },
        ev = {
            key: 0,
            class: `fmfm-ring`,
            viewBox: `0 0 88 88`,
            "aria-hidden": `true`
        },
        tv = [`stroke-dashoffset`],
        nv = {
            key: 0,
            id: `fmfmstatus`,
            class: `k-bg-white k-rounded-[8px] k-px-[16px] !k-text-[12px] k-text-black k-text-center k-py-[12px]`
        },
        rv = {
            class: `k-text-gray-500 k-text-[10px]`
        },
        iv = {
            key: 2,
            id: `remaincount`
        },
        av = {
            class: `fmfmview__contents--counter`
        },
        ov = {
            class: `fmfmview__contents--vip`
        },
        sv = {
            id: `setting`
        },
        cv = {
            key: 1
        },
        lv = {
            key: 1
        },
        uv = hp(xr({
            __name: `App`,
            props: {
                fmfmTarget: {}
            },
            setup(e) {
                let {
                    getLocalStorage: t,
                    setLocalStorage: n
                } = Kp(), r = e, i = Np(), {
                    user: a,
                    isAuthenticated: o,
                    token: s,
                    waiting: c
                } = J(i), {
                    setting: l
                } = J(xm()), u = Pp();
                i.login({
                    interactive: !1
                });
                let d = {
                        Pairs: Fh(),
                        Tinder: Bh(),
                        With: Lh(),
                        Tokare: qh()
                    },
                    {
                        status: f
                    } = J(d[r.fmfmTarget]),
                    p = () => {
                        f.value == `walk` && b(), f.value == `walk` && u.stopWaiting(), f.value == `walk` && d[r.fmfmTarget].stop(), f.value == `stop` && (d[r.fmfmTarget].hasReachedToLimit ? O(`start_at_limit`) : d[r.fmfmTarget].start())
                    },
                    m = q(() => f.value == `walk` && l.value[r.fmfmTarget].fmfmStopRule.stopWhenOverCount && a.value?.isVIP);
                Ir(async () => {
                    oe(), await ce();
                    let e = await t(`mozaic`),
                        n = Sm(a.value);
                    if (e && n) {
                        let e = document.createElement(`style`);
                        e.textContent = `
    body img {
      filter: blur(12px);
    }
    `, document.head.appendChild(e)
                    }!a.value?.isVIP && d[r.fmfmTarget].hasReachedToLimit && Math.random() < .33 && O(`auto_at_limit`)
                });
                let {
                    timer: h
                } = J(qp()), g = q(() => d[r.fmfmTarget].hasReachedToLimit ? `制限解除まで残り ${h.value}` : {
                    walk: `停止`,
                    stop: `開始`,
                    wait: `停止中..`
                } [f.value]), _ = Qp(), {
                    count: v
                } = J(_), {
                    hasReachedToLimit: y
                } = J(d[r.fmfmTarget]), {
                    markManualStop: b
                } = f_({
                    app: r.fmfmTarget,
                    status: f,
                    count: v,
                    hasReachedToLimit: y
                }), x = () => {
                    Ap(`login_click`, {
                        from: `panel`
                    }, r.fmfmTarget), i.login({
                        interactive: !0
                    })
                }, {
                    style: S,
                    drugStart: C
                } = Y_(), w = q(() => a.value?.isVIP ? `無制限` : `${l.value[r.fmfmTarget].limit}人`), T = L(!1), E = L(!1), D = L(`panel_button`), O = e => {
                    D.value = e, E.value = !0
                }, k = async () => {
                    await Ip(!0, `past_due_panel`)
                }, A = () => {
                    T.value = !T.value
                }, ee = L(!1), {
                    version: j
                } = X_(), M = () => {
                    ee.value = !0
                }, te = q(() => r.fmfmTarget == `With` && l.value.With.withFmfmRule?.reload.enable ? d.With.remainCount : r.fmfmTarget == `Pairs` ? d.Pairs.remainCount : l.value[r.fmfmTarget].fmfmStopRule.countLimit - (v.value - d[r.fmfmTarget].startCount)), N = () => {
                    g.value == `停止` ? u.dispatchMessage($.canNotResetCount) : _.reset()
                }, ne = 2 * Math.PI * 40, re = q(() => m.value && te.value > 0), ie = q(() => {
                    let e = l.value[r.fmfmTarget].fmfmStopRule.countLimit,
                        t = e > 0 ? 1 - te.value / e : 0;
                    return Math.min(1, Math.max(0, isNaN(t) ? 0 : t))
                }), ae = q(() => d?.[r.fmfmTarget].stopLatch);
                z(ae, async () => {
                    if (ae.value) try {
                        await i.addFmfmResult({
                            target: r.fmfmTarget,
                            ...d?.[r.fmfmTarget].fmfmResult
                        }), d[r.fmfmTarget].hasReachedToLimit && O(`stop_at_limit`)
                    } catch (e) {
                        console.log(e)
                    }
                });
                let oe = bh,
                    ce = async () => {
                        let e = await t(`tinderAutoStart`),
                            i = await t(`tinderIsExplorer`),
                            a = await t(`tinderExplorerTitle`);
                        console.log({
                            isExplorer: i,
                            explorerTitle: a
                        }), await n({
                            tinderAutoStart: !1
                        }), await Q(4e3), e && r.fmfmTarget == `Tinder` && (i && (J_(new RegExp(a)), await Q(2e3)), d.Tinder.start())
                    };
                return (t, n) => {
                    let i = Kr(`fa`);
                    return V(), H(B, null, [W(gh, {
                        visible: T.value,
                        "fmfm-target": e.fmfmTarget,
                        onClose: n[0] ||= () => T.value = !1
                    }, null, 8, [`visible`, `fmfm-target`]), W(Ng, {
                        visible: R(f) == `walk`,
                        onClick: n[1] ||= () => T.value = !1
                    }, null, 8, [`visible`]), W(Mh), r.fmfmTarget == `Pairs` || r.fmfmTarget == `With` || r.fmfmTarget == `Tinder` ? (V(), xa(Ag, {
                        key: 0,
                        app: r.fmfmTarget
                    }, null, 8, [`app`])) : K(``, !0), W(d_, {
                        "fmfm-target": r.fmfmTarget,
                        onOpenSetting: n[2] ||= () => T.value = !0
                    }, null, 8, [`fmfm-target`]), W(Mg), U(`div`, {
                        id: `fmfmview`,
                        style: se(R(S))
                    }, [U(`div`, Z_, [W(H_, {
                        "fmfm-target": r.fmfmTarget,
                        onPointerdown: R(C)
                    }, null, 8, [`fmfm-target`, `onPointerdown`])]), R(o) ? (V(), H(`div`, Q_, [U(`div`, {
                        class: `fmfm__version`,
                        onClick: M
                    }, `v` + F(R(j)), 1), W(wh, {
                        visible: ee.value,
                        onClick: n[3] ||= () => ee.value = !1
                    }, null, 8, [`visible`]), U(`div`, {
                        class: P([`fmfmview__contents--operation`, {
                            "fmfmview__contents--walk": R(f) == `walk`,
                            "fmfmview__contents--wait": R(f) == `wait`
                        }])
                    }, [U(`div`, $_, [W(g_, {
                        onClick: p,
                        filename: `foot.png`
                    }), re.value ? (V(), H(`svg`, ev, [n[7] ||= U(`circle`, {
                        class: `fmfm-ring__track`,
                        cx: `44`,
                        cy: `44`,
                        r: `40`
                    }, null, -1), U(`circle`, {
                        class: `fmfm-ring__bar`,
                        cx: `44`,
                        cy: `44`,
                        r: `40`,
                        "stroke-dasharray": ne,
                        "stroke-dashoffset": ne * (1 - ie.value)
                    }, null, 8, tv)])) : K(``, !0)]), d[r.fmfmTarget].hasReachedToLimit ? (V(), H(`div`, nv, [n[8] ||= U(`div`, null, [G(`無料プランは1日50人が`), U(`br`), G(`上限になります`)], -1), U(`div`, rv, F(g.value), 1)])) : (V(), H(`div`, {
                        key: 1,
                        id: `fmfmstatus`,
                        class: P({
                            "fmfmstatus--with-remain": re.value
                        })
                    }, F(g.value), 3)), re.value ? (V(), H(`div`, iv, `あと` + F(te.value.toLocaleString()) + `人`, 1)) : K(``, !0)], 2), U(`div`, av, [G(F(R(v)) + ` / ` + F(w.value) + ` `, 1), R(a)?.isVIP ? (V(), H(`p`, {
                        key: 0,
                        onClick: n[4] ||= e => N(),
                        class: `k-cursor-pointer`
                    }, ` リセット `)) : K(``, !0)]), U(`div`, ov, [U(`div`, sv, [n[10] ||= U(`div`, {
                        class: `k-w-[24px]`
                    }, null, -1), U(`p`, {
                        onClick: A,
                        class: `k-cursor-pointer`
                    }, [W(i, {
                        class: `svg-icon`,
                        icon: `gear`
                    }), n[9] ||= G(`設定 `, -1)]), n[11] ||= U(`div`, {
                        class: `k-w-[24px]`
                    }, null, -1)])]), R(a)?.isVIP && R(a)?.isPastDue ? (V(), H(`button`, {
                        key: 0,
                        class: `fmfm-pastdue`,
                        title: `カードの確認・変更（Stripe の管理画面が開きます）`,
                        onClick: k
                    }, [...n[12] ||= [U(`span`, {
                        class: `fmfm-pastdue__main`
                    }, `⚠ お支払いを確認してください`, -1), U(`span`, {
                        class: `fmfm-pastdue__sub`
                    }, `カードを確認すると、そのまま続けられます`, -1)]])) : K(``, !0), R(a)?.isVIP ? K(``, !0) : (V(), H(`div`, cv, [U(`button`, {
                        onClick: n[5] ||= e => O(`panel_button`),
                        class: P([`k-cursor-pointer k-absolute k-bottom-[-42px] k-w-full k-text-[14px] k-bg-gradient-to-r k-from-[#3b82f6] k-to-[#23b0df] hover:k-opacity-90 k-text-white k-py-[6px] k-rounded-[8px] k-transition-colors`, {
                            "k-animate-pulse k-shadow-lg k-shadow-blue-500/50": d[r.fmfmTarget].hasReachedToLimit
                        }])
                    }, ` 有料プランの詳細を見る `, 2), W(Jg, {
                        visible: E.value,
                        source: D.value,
                        fmfmTarget: r.fmfmTarget,
                        onClose: n[6] ||= () => E.value = !1
                    }, null, 8, [`visible`, `source`, `fmfmTarget`])]))])) : (V(), H(`div`, lv, [W(q_, {
                        onClick: x,
                        waiting: R(c)
                    }, null, 8, [`waiting`])]))], 4)], 64)
                }
            }
        }), [
            [`__scopeId`, `data-v-261d6ed6`]
        ]),
        dv = {
            class: `tk-dock`
        },
        fv = {
            id: `fmfmview`,
            class: `tk-island`
        },
        pv = {
            key: 0,
            class: `tk-login`
        },
        mv = {
            key: 0,
            class: `tk-login__wait`
        },
        hv = [`src`],
        gv = {
            key: 1,
            class: `tk-account__blank`
        },
        _v = {
            class: `fmfmview__contents--operation tk-op`
        },
        vv = {
            class: `k-fixed k-font-bold k-text-[16px] k-text-black k-pointer-events-none`
        },
        yv = {
            key: 0,
            class: `k-fixed k-mt-[44px] k-font-bold k-text-[10px] k-text-[lightgray] k-pointer-events-none`
        },
        bv = [`title`],
        xv = {
            key: 0,
            class: `tk-plan__sub`
        },
        Sv = {
            class: `tk-plan__main`
        },
        Cv = {
            key: 0,
            class: `tk-notice__spin`,
            "aria-hidden": `true`
        },
        wv = {
            key: 1,
            class: `tk-notice__icon`,
            "aria-hidden": `true`
        },
        Tv = {
            class: `tk-notice__body`
        },
        Ev = {
            class: `tk-notice__text`
        },
        Dv = {
            key: 0,
            class: `tk-notice__sub`
        },
        Ov = {
            key: 1,
            class: `tk-menu`
        },
        kv = {
            class: `tk-menu__user`
        },
        Av = [`src`],
        jv = {
            class: `tk-menu__name`
        },
        Mv = {
            class: `tk-menu__mail`
        },
        Nv = {
            key: 0,
            class: `tk-menu__end tk-menu__end--due`
        },
        Pv = {
            key: 1,
            class: `tk-menu__end`
        },
        Fv = hp(xr({
            __name: `Tokare`,
            props: {
                fmfmTarget: {}
            },
            setup(e) {
                bh(), console.log(`fmfm target = ${e.fmfmTarget}`);
                let {
                    setting: t
                } = J(xm()), n = qh(), {
                    status: r,
                    hasReachedToLimit: i,
                    notice: a
                } = J(n), o = Np(), {
                    isAuthenticated: s,
                    user: c,
                    waiting: l
                } = J(o);
                o.login({
                    interactive: !1
                }).finally(() => n.resumeIfNeeded());
                let u = L(!1),
                    d = L(!1),
                    f = q(() => {
                        let e = c.value;
                        return !e?.isVIP || !e.isCancancelAtPeriodEnd || !e.periodEnd ? `` : C_(e.periodEnd)
                    }),
                    p = q(() => {
                        let e = c.value?.periodEnd;
                        if (!f.value || !e) return ``;
                        let t = new Date(e);
                        return `${t.getMonth()+1}/${t.getDate()}`
                    }),
                    m = async () => {
                        d.value = !1, await Ip(c.value?.isVIP, `account_menu`)
                    }, h = async () => {
                        d.value = !1, await o.logout()
                    }, g = q(() => ({
                        walk: `停止`,
                        stop: `開始`,
                        wait: `停止中..`
                    })[r.value]), _ = q(() => t.value.Tokare.fmfmStopRule.countLimit - (S.value - n.startCount)), v = q(() => ({
                        walk: `k-bg-[#f2f5dd]`,
                        stop: `k-bg-[#ddf4f5]`,
                        wait: `k-bg-[#e3e0e0]`
                    })[r.value]), y = async () => {
                        r.value == `walk` && w(), r.value == `walk` && n.stop(), r.value == `stop` && n.start()
                    }, {
                        timer: b
                    } = J(qp()), x = Qp(), {
                        count: S
                    } = J(x), C = async () => {
                        r.value == `stop` && await x.reset()
                    }, {
                        markManualStop: w
                    } = f_({
                        app: `Tokare`,
                        status: r,
                        count: S,
                        hasReachedToLimit: i
                    }), T = () => {
                        Ap(`login_click`, {
                            from: `panel`
                        }, `Tokare`), o.login({
                            interactive: !0
                        })
                    }, E = L(`tokare_tab`), D = e => {
                        E.value = e, u.value = !0
                    }, O = () => {
                        d.value = !d.value, d.value && Ap(`account_menu_open`, {
                            vip: !!c.value?.isVIP
                        }, `Tokare`)
                    }, k = L(!1), A = () => {
                        k.value = !k.value
                    };
                return (e, o) => {
                    let b = Kr(`fa`);
                    return V(), H(B, null, [W(gh, {
                        visible: k.value,
                        "fmfm-target": `Tokare`,
                        onClose: o[0] ||= () => {
                            k.value = !1
                        }
                    }, null, 8, [`visible`]), W(Ng, {
                        visible: R(r) == `walk`
                    }, null, 8, [`visible`]), W(Ag, {
                        app: `Tokare`
                    }), W(d_, {
                        "fmfm-target": `Tokare`,
                        onOpenSetting: o[1] ||= () => k.value = !0
                    }), U(`div`, dv, [U(`div`, fv, [R(s) ? (V(), H(B, {
                        key: 1
                    }, [U(`div`, {
                        class: P([`tk-top`, {
                            "has-bonus": R(c)?.isVIP
                        }])
                    }, [W(S_, {
                        "fmfm-target": `Tokare`,
                        small: ``
                    }), U(`button`, {
                        class: P([`tk-account`, {
                            "is-vip": R(c)?.isVIP
                        }]),
                        title: `アカウント`,
                        onClick: O
                    }, [R(c)?.profileImage ? (V(), H(`img`, {
                        key: 0,
                        src: R(c).profileImage,
                        alt: ``,
                        referrerpolicy: `no-referrer`
                    }, null, 8, hv)) : (V(), H(`span`, gv))], 2), U(`div`, {
                        id: `setting`,
                        class: `tk-gear`,
                        title: `設定`,
                        onClick: A
                    }, [U(`p`, null, [W(b, {
                        class: `svg-icon`,
                        icon: `gear`
                    })])])], 2), U(`div`, _v, [W(g_, {
                        class: P(`!k-w-[64px] !k-h-[64px] k-rounded-[36px] ${v.value} k-border-double k-border-[4px] k-border-[lightgreen] hover:k-scale-[1.02]`),
                        onClick: y,
                        filename: `foot.png`
                    }, null, 8, [`class`]), U(`div`, vv, F(g.value), 1), R(r) == `walk` && R(t).Tokare.fmfmStopRule.stopWhenOverCount ? (V(), H(`div`, yv, F(_.value), 1)) : K(``, !0)]), U(`p`, {
                        class: P([`tk-count`, {
                            "is-limit": R(i)
                        }])
                    }, [R(c)?.isVIP ? (V(), H(B, {
                        key: 0
                    }, [G(F(R(S)), 1), o[8] ||= U(`small`, null, `人`, -1)], 64)) : (V(), H(B, {
                        key: 1
                    }, [G(F(R(S)), 1), U(`small`, null, ` / ` + F(R(50)), 1)], 64))], 2), R(c)?.isVIP ? (V(), H(`button`, {
                        key: 0,
                        class: P([`tk-reset`, {
                            "is-hidden": R(r) != `stop` || R(S) == 0
                        }]),
                        title: `今日の人数を0に戻す`,
                        onClick: C
                    }, ` リセット `, 2)) : K(``, !0)], 64)) : (V(), H(`div`, pv, [o[7] ||= U(`p`, {
                        class: `tk-login__text`
                    }, [G(`まずは`), U(`br`), G(`ログイン`)], -1), R(l) ? (V(), H(`div`, mv, [W(g_, {
                        filename: `loading.gif`,
                        class: `!k-w-8`
                    })])) : (V(), H(`button`, {
                        key: 1,
                        class: `tk-login__btn`,
                        onClick: T
                    }, [...o[6] ||= [ka(`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" data-v-06e7fc06><path d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z" fill="#4285F4" data-v-06e7fc06></path><path d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.18-2.54H1.83v2.07A8 8 0 008.98 17z" fill="#34A853" data-v-06e7fc06></path><path d="M4.5 10.52a4.8 4.8 0 010-3.04V5.41H1.83a8 8 0 000 7.18l2.67-2.07z" fill="#FBBC05" data-v-06e7fc06></path><path d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.83 5.4L4.5 7.49a4.77 4.77 0 014.48-3.3z" fill="#EA4335" data-v-06e7fc06></path></svg><span data-v-06e7fc06>Googleで続行</span>`, 2)]]))]))]), R(s) && R(c)?.isVIP ? (V(), H(`button`, {
                        key: 0,
                        class: P([`tk-plan tk-plan--vip`, {
                            "tk-plan--alert": R(c)?.isPastDue
                        }]),
                        title: R(c)?.isPastDue ? `お支払いの確認` : `契約内容の確認`,
                        onClick: O
                    }, [R(c)?.isPastDue ? (V(), H(B, {
                        key: 0
                    }, [o[9] ||= U(`span`, {
                        class: `tk-plan__main`
                    }, `⚠ お支払いを確認`, -1), o[10] ||= U(`span`, {
                        class: `tk-plan__sub`
                    }, `カードの確認へ`, -1)], 64)) : (V(), H(B, {
                        key: 1
                    }, [o[11] ||= U(`span`, {
                        class: `tk-plan__main`
                    }, `✓ 有料プラン`, -1), f.value ? (V(), H(`span`, xv, F(p.value) + `まで`, 1)) : K(``, !0)], 64))], 10, bv)) : R(s) ? (V(), H(`button`, {
                        key: 1,
                        class: P([`tk-plan`, {
                            "tk-plan--alert": R(i)
                        }]),
                        onClick: o[2] ||= e => D(R(i) ? `tokare_tab_limit` : `tokare_tab`)
                    }, [o[12] ||= U(`span`, {
                        class: `tk-plan__sub`
                    }, `無料プラン`, -1), U(`span`, Sv, `👑 ` + F(R(i) ? `無制限にする` : `有料にする`), 1)], 2)) : K(``, !0)]), R(a) && R(s) ? (V(), H(`div`, {
                        key: 0,
                        class: P([`tk-notice`, `tk-notice--${R(a).kind}`]),
                        role: `status`,
                        "aria-live": `polite`
                    }, [R(a).kind === `wait` ? (V(), H(`span`, Cv)) : (V(), H(`span`, wv, F(R(a).kind === `done` ? `!` : `✓`), 1)), U(`div`, Tv, [U(`p`, Ev, F(R(a).text), 1), R(a).sub ? (V(), H(`p`, Dv, F(R(a).sub), 1)) : K(``, !0)]), R(a).kind === `done` ? (V(), H(`button`, {
                        key: 2,
                        class: `tk-notice__close`,
                        title: `閉じる`,
                        onClick: o[3] ||= e => R(n).clearNotice()
                    }, `×`)) : K(``, !0)], 2)) : K(``, !0), d.value && R(s) ? (V(), H(`div`, Ov, [U(`button`, {
                        class: `tk-menu__close`,
                        title: `閉じる`,
                        onClick: o[4] ||= e => d.value = !1
                    }, `×`), U(`div`, kv, [R(c)?.profileImage ? (V(), H(`img`, {
                        key: 0,
                        src: R(c).profileImage,
                        alt: ``,
                        referrerpolicy: `no-referrer`
                    }, null, 8, Av)) : K(``, !0), U(`div`, null, [U(`p`, jv, F(R(c)?.nickName), 1), U(`p`, Mv, F(R(c)?.email), 1)])]), U(`span`, {
                        class: P([`tk-menu__plan`, {
                            "is-vip": R(c)?.isVIP
                        }])
                    }, F(R(c)?.isVIP ? `👑 有料プラン` : `無料プラン`), 3), R(c)?.isVIP && R(c)?.isPastDue ? (V(), H(`p`, Nv, `お支払いが確認できませんでした。カードを確認すると、そのまま続けられます`)) : K(``, !0), f.value ? (V(), H(`p`, Pv, `解約済み・` + F(f.value) + `まで使えます`, 1)) : K(``, !0), U(`button`, {
                        class: `tk-menu__item`,
                        onClick: m
                    }, F(R(c)?.isVIP ? R(c)?.isPastDue ? `カードを確認・変更する` : f.value ? `契約内容の確認・再開` : `契約内容の確認・解約` : `有料プランに申し込む`), 1), U(`button`, {
                        class: `tk-menu__item tk-menu__item--muted`,
                        onClick: h
                    }, `ログアウト`)])) : K(``, !0), W(Jg, {
                        visible: u.value,
                        fmfmTarget: `Tokare`,
                        source: E.value,
                        onClose: o[5] ||= () => u.value = !1
                    }, null, 8, [`visible`, `source`])], 64)
                }
            }
        }), [
            [`__scopeId`, `data-v-06e7fc06`]
        ]),
        Iv = {
            key: 0,
            class: `tk`
        },
        Lv = {
            class: `tk__card`,
            role: `dialog`,
            "aria-label": `東カレをスマホ表示に切り替える手順`
        },
        Rv = {
            key: 0,
            class: `tk__success`
        },
        zv = {
            class: `tk__steps`
        },
        Bv = [`onClick`],
        Vv = {
            class: `tk__step-num`
        },
        Hv = {
            class: `tk__step-label`
        },
        Uv = {
            class: `tk__body`
        },
        Wv = {
            class: `tk__text`
        },
        Gv = {
            class: `tk__shortcut`
        },
        Kv = {
            class: `tk__text`
        },
        qv = {
            class: `tk__shortcut`
        },
        Jv = {
            class: `tk__nav`
        },
        Yv = [`disabled`],
        Xv = hp(xr({
            __name: `TokareHelp`,
            setup(e) {
                Ap(`tokare_help_view`, {}, `Tokare`), bh();
                let t = L(!0),
                    n = () => {
                        t.value = !1
                    },
                    r = [`開発者ツールを開く`, `スマホ表示にする`, `機種を選ぶ`],
                    i = L(0),
                    a = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? {
                        devtools: [`⌘`, `⌥`, `I`],
                        device: [`⌘`, `⇧`, `M`]
                    } : {
                        devtools: [`Ctrl`, `Shift`, `I`],
                        device: [`Ctrl`, `Shift`, `M`]
                    },
                    {
                        width: o
                    } = bm(),
                    s = q(() => o.value <= 500),
                    c = () => location.reload(),
                    l = `url("${vh(`src/assets/foot.png`)}")`,
                    u = {
                        WebkitMaskImage: l,
                        maskImage: l
                    };
                return (e, o) => t.value ? (V(), H(`div`, Iv, [U(`div`, Lv, [U(`button`, {
                    class: `tk__close`,
                    title: `閉じる`,
                    onClick: n
                }, `×`), U(`div`, {
                    class: `tk__head`
                }, [U(`span`, {
                    class: `tk__brand`
                }, [U(`span`, {
                    class: `tk__paw`,
                    style: u
                }), o[2] ||= G(`ふむふむ君`, -1)]), o[3] ||= U(`h2`, {
                    class: `tk__title`
                }, `東カレはスマホ表示で動きます`, -1), o[4] ||= U(`p`, {
                    class: `tk__lead`
                }, `Chromeの機能で、パソコンでもスマホ表示にできます（約1分）`, -1)]), s.value ? (V(), H(`div`, Rv, [o[5] ||= U(`span`, {
                    class: `tk__success-icon`
                }, `✓`, -1), o[6] ||= U(`p`, {
                    class: `tk__success-title`
                }, `スマホ表示になりました！`, -1), o[7] ||= U(`p`, {
                    class: `tk__success-text`
                }, `このまま再読み込みすると、ふむふむ君が使えるようになります`, -1), U(`button`, {
                    class: `tk__primary tk__primary--big`,
                    onClick: c
                }, `ページを再読み込み`)])) : (V(), H(B, {
                    key: 1
                }, [U(`ol`, zv, [(V(), H(B, null, Xr(r, (e, t) => U(`li`, {
                    key: e,
                    class: P([`tk__step`, {
                        "is-current": t === i.value,
                        "is-done": t < i.value
                    }]),
                    onClick: e => i.value = t
                }, [U(`span`, Vv, F(t < i.value ? `✓` : t + 1), 1), U(`span`, Hv, F(e), 1)], 10, Bv)), 64))]), U(`div`, Uv, [i.value === 0 ? (V(), H(B, {
                    key: 0
                }, [o[10] ||= ka(`<div class="tk__visual" data-v-be8828db><div class="mock-menu" data-v-be8828db><div class="mock-menu__bar" data-v-be8828db><span class="mock-menu__dots" data-v-be8828db>⋮</span></div><div class="mock-menu__list" data-v-be8828db><span data-v-be8828db>新しいタブ</span><span data-v-be8828db>履歴</span><span class="is-hit" data-v-be8828db>その他のツール ›</span></div><div class="mock-menu__sub" data-v-be8828db><span data-v-be8828db>ページを別名で保存…</span><span class="is-hit" data-v-be8828db>デベロッパー ツール</span></div></div></div>`, 1), U(`div`, Wv, [o[9] ||= ka(`<p class="tk__step-title" data-v-be8828db>開発者ツールを開く</p><ol class="tk__route" data-v-be8828db><li data-v-be8828db><span class="tk__route-num" data-v-be8828db>1</span>Chrome 右上の <b data-v-be8828db>「⋮」</b> を押す</li><li data-v-be8828db><span class="tk__route-num" data-v-be8828db>2</span><b data-v-be8828db>「その他のツール」</b> を選ぶ</li><li data-v-be8828db><span class="tk__route-num" data-v-be8828db>3</span><b data-v-be8828db>「デベロッパー ツール」</b> を押す</li></ol>`, 2), U(`p`, Gv, [o[8] ||= G(` ショートカット：`, -1), (V(!0), H(B, null, Xr(R(a).devtools, e => (V(), H(`kbd`, {
                    key: e
                }, F(e), 1))), 128))])])], 64)) : i.value === 1 ? (V(), H(B, {
                    key: 1
                }, [o[14] ||= ka(`<div class="tk__visual" data-v-be8828db><div class="mock-devtools" data-v-be8828db><span class="mock-devtools__icon" data-v-be8828db><svg viewBox="0 0 24 24" aria-hidden="true" data-v-be8828db><path class="dash" d="M14 4H4v10" data-v-be8828db></path><path d="M11 11l2.6 9 1.6-3.9 3.9-1.6z" class="fill" data-v-be8828db></path></svg></span><span class="mock-devtools__icon is-hit" data-v-be8828db><svg viewBox="0 0 24 24" aria-hidden="true" data-v-be8828db><path d="M13 18H3.5V6.5h15V8" data-v-be8828db></path><rect x="14.5" y="10" width="6" height="9.5" rx="1" data-v-be8828db></rect></svg></span><span class="mock-devtools__sep" data-v-be8828db></span><span class="mock-devtools__tab is-on" data-v-be8828db>要素</span><span class="mock-devtools__tab" data-v-be8828db>ソース</span></div></div>`, 1), U(`div`, Kv, [o[12] ||= U(`p`, {
                    class: `tk__step-title`
                }, `スマホ表示のボタンを押す`, -1), o[13] ||= U(`p`, {
                    class: `tk__desc`
                }, [G(`開発者ツールの左上にある `), U(`b`, null, `スマホとタブレットのアイコン`), G(` を押します`)], -1), U(`p`, qv, [o[11] ||= G(` ショートカット：`, -1), (V(!0), H(B, null, Xr(R(a).device, e => (V(), H(`kbd`, {
                    key: e
                }, F(e), 1))), 128))])])], 64)) : (V(), H(B, {
                    key: 2
                }, [U(`div`, {
                    class: `tk__visual`
                }, [o[15] ||= U(`div`, {
                    class: `mock-device`
                }, [U(`span`, {
                    class: `mock-device__select is-hit`
                }, [G(`サイズ: `), U(`b`, null, `iPhone XR`), G(` ▾`)]), U(`span`, {
                    class: `mock-device__size`
                }, `414 × 896`)], -1), U(`div`, {
                    class: `mock-phone`
                }, [U(`span`, {
                    class: `tk__paw tk__paw--phone`,
                    style: u
                })])]), o[16] ||= U(`div`, {
                    class: `tk__text`
                }, [U(`p`, {
                    class: `tk__step-title`
                }, `スマホの機種を選ぶ`), U(`p`, {
                    class: `tk__desc`
                }, [G(`表示が切り替わったら、画面の上の「サイズ」から `), U(`b`, null, `iPhone XR`), G(` などのスマホを選びます`)]), U(`p`, {
                    class: `tk__desc`
                }, `スマホ表示になると、ここに再読み込みのボタンが出ます`)], -1)], 64))]), U(`div`, Jv, [U(`button`, {
                    class: `tk__ghost`,
                    disabled: i.value === 0,
                    onClick: o[0] ||= e => i.value--
                }, `戻る`, 8, Yv), i.value < r.length - 1 ? (V(), H(`button`, {
                    key: 0,
                    class: `tk__primary`,
                    onClick: o[1] ||= e => i.value++
                }, `次へ`)) : (V(), H(`button`, {
                    key: 1,
                    class: `tk__primary`,
                    onClick: c
                }, `再読み込みする`))])], 64))])])) : K(``, !0)
            }
        }), [
            [`__scopeId`, `data-v-be8828db`]
        ]);

    function Zv(e, t, n = `body`, r = `beforebegin`) {
        let i = document.querySelector(n);
        i && (i.insertAdjacentHTML(r, `<div id="app"></div>`), ls(e, {
            fmfmTarget: t
        }).use(ks()).component(`fa`, bp).mount(`#app`))
    }
    var Qv = e({
            matches: [`https://pairs.lv/*`, `https://with.is/*`, `https://tinder.com/*`, `https://tokyo-calendar-date.jp/*`],
            runAt: `document_start`,
            cssInjectionMode: `manifest`,
            async main() {
                chrome.runtime.onMessage.addListener((e, t, n) => (t.id !== chrome.runtime.id || e?.type !== `fmfm/whichApp` || n(hg(location.hostname) ?? null), !1));
                let e = window.name == `fmfm`;
                e && Q(500).then(() => window.close()), await Promise.all([Zp(), Q(1200)]), /tinder.com/.test(location.href) ? Zv(uv, `Tinder`) : /pairs.lv/.test(location.href) && !e ? Zv(uv, `Pairs`) : /with.is/.test(location.href) ? Zv(uv, `With`) : /tokyo-calendar-date/.test(location.href) && Zv((() => {
                    if (navigator.userAgentData?.mobile || /Mobile|Android|iPhone/.test(navigator.userAgent)) return !1;
                    let e = /login/.test(location.href),
                        t = /account/.test(location.href),
                        n = !!document.querySelector(`.login_btn`);
                    return !(document.querySelector(`#mainContent`) || n || t || e)
                })() ? Xv : Fv, `Tokare`)
            }
        }),
        $v = {
            debug: (...e) => ([...e], void 0),
            log: (...e) => ([...e], void 0),
            warn: (...e) => ([...e], void 0),
            error: (...e) => ([...e], void 0)
        },
        ey = globalThis.browser?.runtime?.id ? globalThis.browser : globalThis.chrome,
        ty = class e extends Event {
            static EVENT_NAME = ny(`wxt:locationchange`);
            constructor(t, n) {
                super(e.EVENT_NAME, {}), this.newUrl = t, this.oldUrl = n
            }
        };

    function ny(e) {
        return `${ey?.runtime?.id}:content:${e}`
    }
    var ry = typeof globalThis.navigation?.addEventListener == `function`;

    function iy(e) {
        let t, n = !1;
        return {
            run() {
                n || (n = !0, t = new URL(location.href), ry ? globalThis.navigation.addEventListener(`navigate`, e => {
                    let n = new URL(e.destination.url);
                    n.href !== t.href && (window.dispatchEvent(new ty(n, t)), t = n)
                }, {
                    signal: e.signal
                }) : e.setInterval(() => {
                    let e = new URL(location.href);
                    e.href !== t.href && (window.dispatchEvent(new ty(e, t)), t = e)
                }, 1e3))
            }
        }
    }
    var ay = class e {
            static SCRIPT_STARTED_MESSAGE_TYPE = ny(`wxt:content-script-started`);
            id;
            abortController;
            locationWatcher = iy(this);
            constructor(e, t) {
                this.contentScriptName = e, this.options = t, this.id = Math.random().toString(36).slice(2), this.abortController = new AbortController, this.stopOldScripts(), this.listenForNewerScripts()
            }
            get signal() {
                return this.abortController.signal
            }
            abort(e) {
                return this.abortController.abort(e)
            }
            get isInvalid() {
                return ey.runtime?.id ?? this.notifyInvalidated(), this.signal.aborted
            }
            get isValid() {
                return !this.isInvalid
            }
            onInvalidated(e) {
                return this.signal.addEventListener(`abort`, e), () => this.signal.removeEventListener(`abort`, e)
            }
            block() {
                return new Promise(() => {})
            }
            setInterval(e, t) {
                let n = setInterval(() => {
                    this.isValid && e()
                }, t);
                return this.onInvalidated(() => clearInterval(n)), n
            }
            setTimeout(e, t) {
                let n = setTimeout(() => {
                    this.isValid && e()
                }, t);
                return this.onInvalidated(() => clearTimeout(n)), n
            }
            requestAnimationFrame(e) {
                let t = requestAnimationFrame((...t) => {
                    this.isValid && e(...t)
                });
                return this.onInvalidated(() => cancelAnimationFrame(t)), t
            }
            requestIdleCallback(e, t) {
                let n = requestIdleCallback((...t) => {
                    this.signal.aborted || e(...t)
                }, t);
                return this.onInvalidated(() => cancelIdleCallback(n)), n
            }
            addEventListener(e, t, n, r) {
                t === `wxt:locationchange` && this.isValid && this.locationWatcher.run(), e.addEventListener?.(t.startsWith(`wxt:`) ? ny(t) : t, n, {
                    ...r,
                    signal: this.signal
                })
            }
            notifyInvalidated() {
                this.abort(`Content script context invalidated`), $v.debug(`Content script "${this.contentScriptName}" context invalidated`)
            }
            stopOldScripts() {
                document.dispatchEvent(new CustomEvent(e.SCRIPT_STARTED_MESSAGE_TYPE, {
                    detail: {
                        contentScriptName: this.contentScriptName,
                        messageId: this.id
                    }
                })), this.options?.noScriptStartedPostMessage || window.postMessage({
                    type: e.SCRIPT_STARTED_MESSAGE_TYPE,
                    contentScriptName: this.contentScriptName,
                    messageId: this.id
                }, `*`)
            }
            verifyScriptStartedEvent(e) {
                let t = e.detail?.contentScriptName === this.contentScriptName,
                    n = e.detail?.messageId === this.id;
                return t && !n
            }
            listenForNewerScripts() {
                let t = e => {
                    e instanceof CustomEvent && this.verifyScriptStartedEvent(e) && this.notifyInvalidated()
                };
                document.addEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE, t), this.onInvalidated(() => document.removeEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE, t))
            }
        },
        oy = {
            debug: (...e) => ([...e], void 0),
            log: (...e) => ([...e], void 0),
            warn: (...e) => ([...e], void 0),
            error: (...e) => ([...e], void 0)
        };
    return (async () => {
        try {
            let {
                main: e,
                ...t
            } = Qv;
            return await e(new ay(`content`, t))
        } catch (e) {
            throw oy.error(`The content script "content" crashed on startup!`, e), e
        }
    })()
})();