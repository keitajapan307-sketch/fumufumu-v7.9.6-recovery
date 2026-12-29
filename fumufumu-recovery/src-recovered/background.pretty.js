var background = (function() {
    function e(e) {
        return e == null || typeof e == `function` ? {
            main: e
        } : e
    }
    var t = () => void 0,
        n = function(e) {
            let t = [],
                n = 0;
            for (let r = 0; r < e.length; r++) {
                let i = e.charCodeAt(r);
                i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) == 55296 && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) == 56320 ? (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128)
            }
            return t
        },
        r = function(e) {
            let t = [],
                n = 0,
                r = 0;
            for (; n < e.length;) {
                let i = e[n++];
                if (i < 128) t[r++] = String.fromCharCode(i);
                else if (i > 191 && i < 224) {
                    let a = e[n++];
                    t[r++] = String.fromCharCode((i & 31) << 6 | a & 63)
                } else if (i > 239 && i < 365) {
                    let a = e[n++],
                        o = e[n++],
                        s = e[n++],
                        c = ((i & 7) << 18 | (a & 63) << 12 | (o & 63) << 6 | s & 63) - 65536;
                    t[r++] = String.fromCharCode(55296 + (c >> 10)), t[r++] = String.fromCharCode(56320 + (c & 1023))
                } else {
                    let a = e[n++],
                        o = e[n++];
                    t[r++] = String.fromCharCode((i & 15) << 12 | (a & 63) << 6 | o & 63)
                }
            }
            return t.join(``)
        },
        i = {
            byteToCharMap_: null,
            charToByteMap_: null,
            byteToCharMapWebSafe_: null,
            charToByteMapWebSafe_: null,
            ENCODED_VALS_BASE: `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`,
            get ENCODED_VALS() {
                return this.ENCODED_VALS_BASE + `+/=`
            },
            get ENCODED_VALS_WEBSAFE() {
                return this.ENCODED_VALS_BASE + `-_.`
            },
            HAS_NATIVE_SUPPORT: typeof atob == `function`,
            encodeByteArray(e, t) {
                if (!Array.isArray(e)) throw Error(`encodeByteArray takes an array as a parameter`);
                this.init_();
                let n = t ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
                    r = [];
                for (let t = 0; t < e.length; t += 3) {
                    let i = e[t],
                        a = t + 1 < e.length,
                        o = a ? e[t + 1] : 0,
                        s = t + 2 < e.length,
                        c = s ? e[t + 2] : 0,
                        l = i >> 2,
                        u = (i & 3) << 4 | o >> 4,
                        d = (o & 15) << 2 | c >> 6,
                        f = c & 63;
                    s || (f = 64, a || (d = 64)), r.push(n[l], n[u], n[d], n[f])
                }
                return r.join(``)
            },
            encodeString(e, t) {
                return this.HAS_NATIVE_SUPPORT && !t ? btoa(e) : this.encodeByteArray(n(e), t)
            },
            decodeString(e, t) {
                return this.HAS_NATIVE_SUPPORT && !t ? atob(e) : r(this.decodeStringToByteArray(e, t))
            },
            decodeStringToByteArray(e, t) {
                this.init_();
                let n = t ? this.charToByteMapWebSafe_ : this.charToByteMap_,
                    r = [];
                for (let t = 0; t < e.length;) {
                    let i = n[e.charAt(t++)],
                        o = t < e.length ? n[e.charAt(t)] : 0;
                    ++t;
                    let s = t < e.length ? n[e.charAt(t)] : 64;
                    ++t;
                    let c = t < e.length ? n[e.charAt(t)] : 64;
                    if (++t, i == null || o == null || s == null || c == null) throw new a;
                    let l = i << 2 | o >> 4;
                    if (r.push(l), s !== 64) {
                        let e = o << 4 & 240 | s >> 2;
                        if (r.push(e), c !== 64) {
                            let e = s << 6 & 192 | c;
                            r.push(e)
                        }
                    }
                }
                return r
            },
            init_() {
                if (!this.byteToCharMap_) {
                    this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
                    for (let e = 0; e < this.ENCODED_VALS.length; e++) this.byteToCharMap_[e] = this.ENCODED_VALS.charAt(e), this.charToByteMap_[this.byteToCharMap_[e]] = e, this.byteToCharMapWebSafe_[e] = this.ENCODED_VALS_WEBSAFE.charAt(e), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]] = e, e >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)] = e, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)] = e)
                }
            }
        },
        a = class extends Error {
            constructor() {
                super(...arguments), this.name = `DecodeBase64StringError`
            }
        },
        o = function(e) {
            let t = n(e);
            return i.encodeByteArray(t, !0)
        },
        s = function(e) {
            return o(e).replace(/\./g, ``)
        },
        c = function(e) {
            try {
                return i.decodeString(e, !0)
            } catch (e) {
                console.error(`base64Decode failed: `, e)
            }
            return null
        };

    function l() {
        if (typeof self < `u`) return self;
        if (typeof window < `u`) return window;
        if (typeof global < `u`) return global;
        throw Error(`Unable to locate global object.`)
    }
    var u = () => l().__FIREBASE_DEFAULTS__,
        d = () => {
            if (typeof process > `u` || process.env === void 0) return;
            let e = process.env.__FIREBASE_DEFAULTS__;
            if (e) return JSON.parse(e)
        },
        f = () => {
            if (typeof document > `u`) return;
            let e;
            try {
                e = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
            } catch {
                return
            }
            let t = e && c(e[1]);
            return t && JSON.parse(t)
        },
        ee = () => {
            try {
                return t() || u() || d() || f()
            } catch (e) {
                console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
                return
            }
        },
        p = e => ee()?.emulatorHosts?.[e],
        m = e => {
            let t = p(e);
            if (!t) return;
            let n = t.lastIndexOf(`:`);
            if (n <= 0 || n + 1 === t.length) throw Error(`Invalid host ${t} with no separate hostname and port!`);
            let r = parseInt(t.substring(n + 1), 10);
            return t[0] === `[` ? [t.substring(1, n - 1), r] : [t.substring(0, n), r]
        },
        h = () => ee()?.config,
        g = class {
            constructor() {
                this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise((e, t) => {
                    this.resolve = e, this.reject = t
                })
            }
            wrapCallback(e) {
                return (t, n) => {
                    t ? this.reject(t) : this.resolve(n), typeof e == `function` && (this.promise.catch(() => {}), e.length === 1 ? e(t) : e(t, n))
                }
            }
        };

    function te(e, t) {
        if (e.uid) throw Error(`The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.`);
        let n = {
                alg: `none`,
                type: `JWT`
            },
            r = t || `demo-project`,
            i = e.iat || 0,
            a = e.sub || e.user_id;
        if (!a) throw Error(`mockUserToken must contain 'sub' or 'user_id' field!`);
        let o = {
            iss: `https://securetoken.google.com/${r}`,
            aud: r,
            iat: i,
            exp: i + 3600,
            auth_time: i,
            sub: a,
            user_id: a,
            firebase: {
                sign_in_provider: `custom`,
                identities: {}
            },
            ...e
        };
        return [s(JSON.stringify(n)), s(JSON.stringify(o)), ``].join(`.`)
    }

    function _() {
        return typeof navigator < `u` && typeof navigator.userAgent == `string` ? navigator.userAgent : ``
    }

    function ne() {
        return typeof window < `u` && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(_())
    }

    function re() {
        return typeof navigator < `u` && navigator.userAgent === `Cloudflare-Workers`
    }

    function ie() {
        let e = typeof chrome == `object` ? chrome.runtime : typeof browser == `object` ? browser.runtime : void 0;
        return typeof e == `object` && e.id !== void 0
    }

    function ae() {
        return typeof navigator == `object` && navigator.product === `ReactNative`
    }

    function oe() {
        try {
            return typeof indexedDB == `object`
        } catch {
            return !1
        }
    }

    function se() {
        return new Promise((e, t) => {
            try {
                let n = !0,
                    r = `validate-browser-context-for-indexeddb-analytics-module`,
                    i = self.indexedDB.open(r);
                i.onsuccess = () => {
                    i.result.close(), n || self.indexedDB.deleteDatabase(r), e(!0)
                }, i.onupgradeneeded = () => {
                    n = !1
                }, i.onerror = () => {
                    t(i.error?.message || ``)
                }
            } catch (e) {
                t(e)
            }
        })
    }
    var ce = `FirebaseError`,
        v = class e extends Error {
            constructor(t, n, r) {
                super(n), this.code = t, this.customData = r, this.name = ce, Object.setPrototypeOf(this, e.prototype), Error.captureStackTrace && Error.captureStackTrace(this, le.prototype.create)
            }
        },
        le = class {
            constructor(e, t, n) {
                this.service = e, this.serviceName = t, this.errors = n
            }
            create(e, ...t) {
                let n = t[0] || {},
                    r = `${this.service}/${e}`,
                    i = this.errors[e],
                    a = i ? ue(i, n) : `Error`;
                return new v(r, `${this.serviceName}: ${a} (${r}).`, n)
            }
        };

    function ue(e, t) {
        try {
            let n = 0,
                r = ``;
            for (; n < e.length;) {
                let i = e.indexOf(`{$`, n);
                if (i === -1) {
                    r += e.substring(n);
                    break
                }
                let a = e.indexOf(`}`, i + 2);
                if (a === -1) {
                    r += e.substring(n);
                    break
                }
                let o = e.substring(i + 2, a),
                    s = t[o];
                r += e.substring(n, i) + (s == null ? `<${o}?>` : String(s)), n = a + 1
            }
            return r
        } catch {
            return e
        }
    }

    function de(e, t) {
        if (e === t) return !0;
        let n = Object.keys(e),
            r = Object.keys(t);
        for (let i of n) {
            if (!r.includes(i)) return !1;
            let n = e[i],
                a = t[i];
            if (fe(n) && fe(a)) {
                if (!de(n, a)) return !1
            } else if (n !== a) return !1
        }
        for (let e of r)
            if (!n.includes(e)) return !1;
        return !0
    }

    function fe(e) {
        return typeof e == `object` && !!e
    }

    function pe(e) {
        let t = [];
        for (let [n, r] of Object.entries(e)) Array.isArray(r) ? r.forEach(e => {
            t.push(encodeURIComponent(n) + `=` + encodeURIComponent(e))
        }) : t.push(encodeURIComponent(n) + `=` + encodeURIComponent(r));
        return t.length ? `&` + t.join(`&`) : ``
    }

    function me(e, t) {
        let n = new he(e, t);
        return n.subscribe.bind(n)
    }
    var he = class {
        constructor(e, t) {
            this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = t, this.task.then(() => {
                e(this)
            }).catch(e => {
                this.error(e)
            })
        }
        next(e) {
            this.forEachObserver(t => {
                t.next(e)
            })
        }
        error(e) {
            this.forEachObserver(t => {
                t.error(e)
            }), this.close(e)
        }
        complete() {
            this.forEachObserver(e => {
                e.complete()
            }), this.close()
        }
        subscribe(e, t, n) {
            let r;
            if (e === void 0 && t === void 0 && n === void 0) throw Error(`Missing Observer.`);
            r = ge(e, [`next`, `error`, `complete`]) ? e : {
                next: e,
                error: t,
                complete: n
            }, r.next === void 0 && (r.next = _e), r.error === void 0 && (r.error = _e), r.complete === void 0 && (r.complete = _e);
            let i = this.unsubscribeOne.bind(this, this.observers.length);
            return this.finalized && this.task.then(() => {
                try {
                    this.finalError ? r.error(this.finalError) : r.complete()
                } catch {}
            }), this.observers.push(r), i
        }
        unsubscribeOne(e) {
            this.observers !== void 0 && this.observers[e] !== void 0 && (delete this.observers[e], --this.observerCount, this.observerCount === 0 && this.onNoObservers !== void 0 && this.onNoObservers(this))
        }
        forEachObserver(e) {
            if (!this.finalized)
                for (let t = 0; t < this.observers.length; t++) this.sendOne(t, e)
        }
        sendOne(e, t) {
            this.task.then(() => {
                if (this.observers !== void 0 && this.observers[e] !== void 0) try {
                    t(this.observers[e])
                } catch (e) {
                    typeof console < `u` && console.error && console.error(e)
                }
            })
        }
        close(e) {
            this.finalized || (this.finalized = !0, e !== void 0 && (this.finalError = e), this.task.then(() => {
                this.observers = void 0, this.onNoObservers = void 0
            }))
        }
    };

    function ge(e, t) {
        if (typeof e != `object` || !e) return !1;
        for (let n of t)
            if (n in e && typeof e[n] == `function`) return !0;
        return !1
    }

    function _e() {}

    function y(e) {
        return e && e._delegate ? e._delegate : e
    }

    function ve(e) {
        try {
            return (e.startsWith(`http://`) || e.startsWith(`https://`) ? new URL(e).hostname : e).endsWith(`.cloudworkstations.dev`)
        } catch {
            return !1
        }
    }
    async function ye(e) {
        return (await fetch(e, {
            credentials: `include`
        })).ok
    }
    var be = class {
            constructor(e, t, n) {
                this.name = e, this.instanceFactory = t, this.type = n, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = `LAZY`, this.onInstanceCreated = null
            }
            setInstantiationMode(e) {
                return this.instantiationMode = e, this
            }
            setMultipleInstances(e) {
                return this.multipleInstances = e, this
            }
            setServiceProps(e) {
                return this.serviceProps = e, this
            }
            setInstanceCreatedCallback(e) {
                return this.onInstanceCreated = e, this
            }
        },
        xe = `[DEFAULT]`,
        Se = class {
            constructor(e, t) {
                this.name = e, this.container = t, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
            }
            get(e) {
                let t = this.normalizeInstanceIdentifier(e);
                if (!this.instancesDeferred.has(t)) {
                    let e = new g;
                    if (this.instancesDeferred.set(t, e), this.isInitialized(t) || this.shouldAutoInitialize()) try {
                        let n = this.getOrInitializeService({
                            instanceIdentifier: t
                        });
                        n && e.resolve(n)
                    } catch {}
                }
                return this.instancesDeferred.get(t).promise
            }
            getImmediate(e) {
                let t = this.normalizeInstanceIdentifier(e?.identifier),
                    n = e?.optional ?? !1;
                if (this.isInitialized(t) || this.shouldAutoInitialize()) try {
                    return this.getOrInitializeService({
                        instanceIdentifier: t
                    })
                } catch (e) {
                    if (n) return null;
                    throw e
                }
                if (n) return null;
                throw Error(`Service ${this.name} is not available`)
            }
            getComponent() {
                return this.component
            }
            setComponent(e) {
                if (e.name !== this.name) throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
                if (this.component) throw Error(`Component for ${this.name} has already been provided`);
                if (this.component = e, this.shouldAutoInitialize()) {
                    if (we(e)) try {
                        this.getOrInitializeService({
                            instanceIdentifier: xe
                        })
                    } catch {}
                    for (let [e, t] of this.instancesDeferred.entries()) {
                        let n = this.normalizeInstanceIdentifier(e);
                        try {
                            let e = this.getOrInitializeService({
                                instanceIdentifier: n
                            });
                            t.resolve(e)
                        } catch {}
                    }
                }
            }
            clearInstance(e = xe) {
                this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e)
            }
            async delete() {
                let e = Array.from(this.instances.values());
                await Promise.all([...e.filter(e => `INTERNAL` in e).map(e => e.INTERNAL.delete()), ...e.filter(e => `_delete` in e).map(e => e._delete())])
            }
            isComponentSet() {
                return this.component != null
            }
            isInitialized(e = xe) {
                return this.instances.has(e)
            }
            getOptions(e = xe) {
                return this.instancesOptions.get(e) || {}
            }
            initialize(e = {}) {
                let {
                    options: t = {}
                } = e, n = this.normalizeInstanceIdentifier(e.instanceIdentifier);
                if (this.isInitialized(n)) throw Error(`${this.name}(${n}) has already been initialized`);
                if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
                let r = this.getOrInitializeService({
                    instanceIdentifier: n,
                    options: t
                });
                for (let [e, t] of this.instancesDeferred.entries()) n === this.normalizeInstanceIdentifier(e) && t.resolve(r);
                return r
            }
            onInit(e, t) {
                let n = this.normalizeInstanceIdentifier(t),
                    r = this.onInitCallbacks.get(n) ?? new Set;
                r.add(e), this.onInitCallbacks.set(n, r);
                let i = this.instances.get(n);
                return i && e(i, n), () => {
                    r.delete(e)
                }
            }
            invokeOnInitCallbacks(e, t) {
                let n = this.onInitCallbacks.get(t);
                if (n)
                    for (let r of n) try {
                        r(e, t)
                    } catch {}
            }
            getOrInitializeService({
                instanceIdentifier: e,
                options: t = {}
            }) {
                let n = this.instances.get(e);
                if (!n && this.component && (n = this.component.instanceFactory(this.container, {
                        instanceIdentifier: Ce(e),
                        options: t
                    }), this.instances.set(e, n), this.instancesOptions.set(e, t), this.invokeOnInitCallbacks(n, e), this.component.onInstanceCreated)) try {
                    this.component.onInstanceCreated(this.container, e, n)
                } catch {}
                return n || null
            }
            normalizeInstanceIdentifier(e = xe) {
                return this.component ? this.component.multipleInstances ? e : xe : e
            }
            shouldAutoInitialize() {
                return !!this.component && this.component.instantiationMode !== `EXPLICIT`
            }
        };

    function Ce(e) {
        return e === xe ? void 0 : e
    }

    function we(e) {
        return e.instantiationMode === `EAGER`
    }
    var Te = class {
            constructor(e) {
                this.name = e, this.providers = new Map
            }
            addComponent(e) {
                let t = this.getProvider(e.name);
                if (t.isComponentSet()) throw Error(`Component ${e.name} has already been registered with ${this.name}`);
                t.setComponent(e)
            }
            addOrOverwriteComponent(e) {
                this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e)
            }
            getProvider(e) {
                if (this.providers.has(e)) return this.providers.get(e);
                let t = new Se(e, this);
                return this.providers.set(e, t), t
            }
            getProviders() {
                return Array.from(this.providers.values())
            }
        },
        Ee = [],
        b;
    (function(e) {
        e[e.DEBUG = 0] = `DEBUG`, e[e.VERBOSE = 1] = `VERBOSE`, e[e.INFO = 2] = `INFO`, e[e.WARN = 3] = `WARN`, e[e.ERROR = 4] = `ERROR`, e[e.SILENT = 5] = `SILENT`
    })(b ||= {});
    var De = {
            debug: b.DEBUG,
            verbose: b.VERBOSE,
            info: b.INFO,
            warn: b.WARN,
            error: b.ERROR,
            silent: b.SILENT
        },
        Oe = b.INFO,
        ke = {
            [b.DEBUG]: `log`,
            [b.VERBOSE]: `log`,
            [b.INFO]: `info`,
            [b.WARN]: `warn`,
            [b.ERROR]: `error`
        },
        Ae = (e, t, ...n) => {
            if (t < e.logLevel) return;
            let r = new Date().toISOString(),
                i = ke[t];
            if (i) console[i](`[${r}]  ${e.name}:`, ...n);
            else throw Error(`Attempted to log a message with an invalid logType (value: ${t})`)
        },
        je = class {
            constructor(e) {
                this.name = e, this._logLevel = Oe, this._logHandler = Ae, this._userLogHandler = null, Ee.push(this)
            }
            get logLevel() {
                return this._logLevel
            }
            set logLevel(e) {
                if (!(e in b)) throw TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
                this._logLevel = e
            }
            setLogLevel(e) {
                this._logLevel = typeof e == `string` ? De[e] : e
            }
            get logHandler() {
                return this._logHandler
            }
            set logHandler(e) {
                if (typeof e != `function`) throw TypeError("Value assigned to `logHandler` must be a function");
                this._logHandler = e
            }
            get userLogHandler() {
                return this._userLogHandler
            }
            set userLogHandler(e) {
                this._userLogHandler = e
            }
            debug(...e) {
                this._userLogHandler && this._userLogHandler(this, b.DEBUG, ...e), this._logHandler(this, b.DEBUG, ...e)
            }
            log(...e) {
                this._userLogHandler && this._userLogHandler(this, b.VERBOSE, ...e), this._logHandler(this, b.VERBOSE, ...e)
            }
            info(...e) {
                this._userLogHandler && this._userLogHandler(this, b.INFO, ...e), this._logHandler(this, b.INFO, ...e)
            }
            warn(...e) {
                this._userLogHandler && this._userLogHandler(this, b.WARN, ...e), this._logHandler(this, b.WARN, ...e)
            }
            error(...e) {
                this._userLogHandler && this._userLogHandler(this, b.ERROR, ...e), this._logHandler(this, b.ERROR, ...e)
            }
        },
        Me = (e, t) => t.some(t => e instanceof t),
        Ne, Pe;

    function Fe() {
        return Ne ||= [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction]
    }

    function Ie() {
        return Pe ||= [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey]
    }
    var Le = new WeakMap,
        Re = new WeakMap,
        ze = new WeakMap,
        Be = new WeakMap,
        Ve = new WeakMap;

    function He(e) {
        let t = new Promise((t, n) => {
            let r = () => {
                    e.removeEventListener(`success`, i), e.removeEventListener(`error`, a)
                },
                i = () => {
                    t(x(e.result)), r()
                },
                a = () => {
                    n(e.error), r()
                };
            e.addEventListener(`success`, i), e.addEventListener(`error`, a)
        });
        return t.then(t => {
            t instanceof IDBCursor && Le.set(t, e)
        }).catch(() => {}), Ve.set(t, e), t
    }

    function Ue(e) {
        if (Re.has(e)) return;
        let t = new Promise((t, n) => {
            let r = () => {
                    e.removeEventListener(`complete`, i), e.removeEventListener(`error`, a), e.removeEventListener(`abort`, a)
                },
                i = () => {
                    t(), r()
                },
                a = () => {
                    n(e.error || new DOMException(`AbortError`, `AbortError`)), r()
                };
            e.addEventListener(`complete`, i), e.addEventListener(`error`, a), e.addEventListener(`abort`, a)
        });
        Re.set(e, t)
    }
    var We = {
        get(e, t, n) {
            if (e instanceof IDBTransaction) {
                if (t === `done`) return Re.get(e);
                if (t === `objectStoreNames`) return e.objectStoreNames || ze.get(e);
                if (t === `store`) return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0])
            }
            return x(e[t])
        },
        set(e, t, n) {
            return e[t] = n, !0
        },
        has(e, t) {
            return e instanceof IDBTransaction && (t === `done` || t === `store`) || t in e
        }
    };

    function Ge(e) {
        We = e(We)
    }

    function Ke(e) {
        return e === IDBDatabase.prototype.transaction && !(`objectStoreNames` in IDBTransaction.prototype) ? function(t, ...n) {
            let r = e.call(Je(this), t, ...n);
            return ze.set(r, t.sort ? t.sort() : [t]), x(r)
        } : Ie().includes(e) ? function(...t) {
            return e.apply(Je(this), t), x(Le.get(this))
        } : function(...t) {
            return x(e.apply(Je(this), t))
        }
    }

    function qe(e) {
        return typeof e == `function` ? Ke(e) : (e instanceof IDBTransaction && Ue(e), Me(e, Fe()) ? new Proxy(e, We) : e)
    }

    function x(e) {
        if (e instanceof IDBRequest) return He(e);
        if (Be.has(e)) return Be.get(e);
        let t = qe(e);
        return t !== e && (Be.set(e, t), Ve.set(t, e)), t
    }
    var Je = e => Ve.get(e);

    function Ye(e, t, {
        blocked: n,
        upgrade: r,
        blocking: i,
        terminated: a
    } = {}) {
        let o = indexedDB.open(e, t),
            s = x(o);
        return r && o.addEventListener(`upgradeneeded`, e => {
            r(x(o.result), e.oldVersion, e.newVersion, x(o.transaction), e)
        }), n && o.addEventListener(`blocked`, e => n(e.oldVersion, e.newVersion, e)), s.then(e => {
            a && e.addEventListener(`close`, () => a()), i && e.addEventListener(`versionchange`, e => i(e.oldVersion, e.newVersion, e))
        }).catch(() => {}), s
    }
    var Xe = [`get`, `getKey`, `getAll`, `getAllKeys`, `count`],
        Ze = [`put`, `add`, `delete`, `clear`],
        Qe = new Map;

    function $e(e, t) {
        if (!(e instanceof IDBDatabase && !(t in e) && typeof t == `string`)) return;
        if (Qe.get(t)) return Qe.get(t);
        let n = t.replace(/FromIndex$/, ``),
            r = t !== n,
            i = Ze.includes(n);
        if (!(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || Xe.includes(n))) return;
        let a = async function(e, ...t) {
            let a = this.transaction(e, i ? `readwrite` : `readonly`),
                o = a.store;
            return r && (o = o.index(t.shift())), (await Promise.all([o[n](...t), i && a.done]))[0]
        };
        return Qe.set(t, a), a
    }
    Ge(e => ({
        ...e,
        get: (t, n, r) => $e(t, n) || e.get(t, n, r),
        has: (t, n) => !!$e(t, n) || e.has(t, n)
    }));
    var et = class {
        constructor(e) {
            this.container = e
        }
        getPlatformInfoString() {
            return this.container.getProviders().map(e => {
                if (tt(e)) {
                    let t = e.getImmediate();
                    return `${t.library}/${t.version}`
                }
                return null
            }).filter(e => e).join(` `)
        }
    };

    function tt(e) {
        return e.getComponent()?.type === `VERSION`
    }
    var nt = `@firebase/app`,
        rt = `0.16.7`,
        S = new je(`@firebase/app`),
        it = `@firebase/app-compat`,
        at = `@firebase/analytics-compat`,
        ot = `@firebase/analytics`,
        st = `@firebase/app-check-compat`,
        ct = `@firebase/app-check`,
        lt = `@firebase/auth`,
        ut = `@firebase/auth-compat`,
        dt = `@firebase/crashlytics`,
        ft = `@firebase/database`,
        pt = `@firebase/data-connect`,
        mt = `@firebase/database-compat`,
        ht = `@firebase/functions`,
        gt = `@firebase/functions-compat`,
        _t = `@firebase/installations`,
        vt = `@firebase/installations-compat`,
        yt = `@firebase/messaging`,
        bt = `@firebase/messaging-compat`,
        xt = `@firebase/performance`,
        St = `@firebase/performance-compat`,
        Ct = `@firebase/remote-config`,
        wt = `@firebase/remote-config-compat`,
        Tt = `@firebase/storage`,
        Et = `@firebase/storage-compat`,
        Dt = `@firebase/firestore`,
        Ot = `@firebase/ai`,
        kt = `@firebase/firestore-compat`,
        At = `firebase`,
        jt = `13.4.0`,
        Mt = `[DEFAULT]`,
        Nt = {
            [nt]: `fire-core`,
            [it]: `fire-core-compat`,
            [ot]: `fire-analytics`,
            [at]: `fire-analytics-compat`,
            [ct]: `fire-app-check`,
            [st]: `fire-app-check-compat`,
            [lt]: `fire-auth`,
            [ut]: `fire-auth-compat`,
            [dt]: `fire-cls`,
            [ft]: `fire-rtdb`,
            [pt]: `fire-data-connect`,
            [mt]: `fire-rtdb-compat`,
            [ht]: `fire-fn`,
            [gt]: `fire-fn-compat`,
            [_t]: `fire-iid`,
            [vt]: `fire-iid-compat`,
            [yt]: `fire-fcm`,
            [bt]: `fire-fcm-compat`,
            [xt]: `fire-perf`,
            [St]: `fire-perf-compat`,
            [Ct]: `fire-rc`,
            [wt]: `fire-rc-compat`,
            [Tt]: `fire-gcs`,
            [Et]: `fire-gcs-compat`,
            [Dt]: `fire-fst`,
            [kt]: `fire-fst-compat`,
            [Ot]: `fire-vertex`,
            "fire-js": `fire-js`,
            [At]: `fire-js-all`
        },
        Pt = new Map,
        Ft = new Map,
        It = new Map;

    function Lt(e, t) {
        try {
            e.container.addComponent(t)
        } catch (n) {
            S.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`, n)
        }
    }

    function Rt(e) {
        let t = e.name;
        if (It.has(t)) return S.debug(`There were multiple attempts to register component ${t}.`), !1;
        It.set(t, e);
        for (let t of Pt.values()) Lt(t, e);
        for (let t of Ft.values()) Lt(t, e);
        return !0
    }

    function zt(e, t) {
        let n = e.container.getProvider(`heartbeat`).getImmediate({
            optional: !0
        });
        return n && n.triggerHeartbeat(), e.container.getProvider(t)
    }

    function C(e) {
        return e != null && e.settings !== void 0
    }
    var w = new le(`app`, `Firebase`, {
            "no-app": `No Firebase App '{$appName}' has been created - call initializeApp() first`,
            "bad-app-name": `Illegal App name: '{$appName}'`,
            "duplicate-app": `Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.`,
            "app-deleted": `Firebase App named '{$appName}' already deleted`,
            "server-app-deleted": `Firebase Server App has been deleted`,
            "no-options": `Need to provide options, when not being deployed to hosting via source.`,
            "invalid-app-argument": `firebase.{$appName}() takes either no argument or a Firebase App instance.`,
            "invalid-log-argument": "First argument to `onLog` must be null or a function.",
            "idb-open": `Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.`,
            "idb-get": `Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.`,
            "idb-set": `Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.`,
            "idb-delete": `Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.`,
            "finalization-registry-not-supported": `FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.`,
            "invalid-server-app-environment": `FirebaseServerApp is not for use in browser environments.`
        }),
        Bt = class {
            constructor(e, t, n) {
                this._isDeleted = !1, this._options = {
                    ...e
                }, this._config = {
                    ...t
                }, this._name = t.name, this._automaticDataCollectionEnabled = t.automaticDataCollectionEnabled, this._container = n, this.container.addComponent(new be(`app`, () => this, `PUBLIC`))
            }
            get automaticDataCollectionEnabled() {
                return this.checkDestroyed(), this._automaticDataCollectionEnabled
            }
            set automaticDataCollectionEnabled(e) {
                this.checkDestroyed(), this._automaticDataCollectionEnabled = e
            }
            get name() {
                return this.checkDestroyed(), this._name
            }
            get options() {
                return this.checkDestroyed(), this._options
            }
            get config() {
                return this.checkDestroyed(), this._config
            }
            get container() {
                return this._container
            }
            get isDeleted() {
                return this._isDeleted
            }
            set isDeleted(e) {
                this._isDeleted = e
            }
            checkDestroyed() {
                if (this.isDeleted) throw w.create(`app-deleted`, {
                    appName: this._name
                })
            }
        },
        Vt = jt;

    function Ht(e, t = {}) {
        let n = e;
        typeof t != `object` && (t = {
            name: t
        });
        let r = {
                name: Mt,
                automaticDataCollectionEnabled: !0,
                ...t
            },
            i = r.name;
        if (typeof i != `string` || !i) throw w.create(`bad-app-name`, {
            appName: String(i)
        });
        if (n ||= h(), !n) throw w.create(`no-options`);
        let a = Pt.get(i);
        if (a) {
            if (!de(n, a.options)) throw w.create(`duplicate-app`, {
                appName: i,
                mismatchedParam: `options`,
                oldValue: JSON.stringify(a.options),
                newValue: JSON.stringify(n)
            });
            if (de(r, a.config)) return a;
            throw w.create(`duplicate-app`, {
                appName: i,
                mismatchedParam: `config`,
                oldValue: JSON.stringify(a.config),
                newValue: JSON.stringify(r)
            })
        }
        let o = new Te(i);
        for (let e of It.values()) o.addComponent(e);
        let s = new Bt(n, r, o);
        return Pt.set(i, s), s
    }

    function Ut(e = Mt) {
        let t = Pt.get(e);
        if (!t && e === `[DEFAULT]` && h()) return Ht();
        if (!t) throw w.create(`no-app`, {
            appName: e
        });
        return t
    }

    function T(e, t, n) {
        let r = Nt[e] ?? e;
        n && (r += `-${n}`);
        let i = r.match(/\s|\//),
            a = t.match(/\s|\//);
        if (i || a) {
            let e = [`Unable to register library "${r}" with version "${t}":`];
            i && e.push(`library name "${r}" contains illegal characters (whitespace or "/")`), i && a && e.push(`and`), a && e.push(`version name "${t}" contains illegal characters (whitespace or "/")`), S.warn(e.join(` `))
        } else Rt(new be(`${r}-version`, () => ({
            library: r,
            version: t
        }), `VERSION`))
    }
    var Wt = `firebase-heartbeat-database`,
        Gt = 1,
        Kt = `firebase-heartbeat-store`,
        qt = null;

    function Jt() {
        return qt ||= Ye(Wt, Gt, {
            upgrade: (e, t) => {
                if (t === 0) try {
                    e.createObjectStore(Kt)
                } catch (e) {
                    console.warn(e)
                }
            }
        }).catch(e => {
            throw w.create(`idb-open`, {
                originalErrorMessage: e.message
            })
        }), qt
    }
    async function Yt(e) {
        try {
            let t = (await Jt()).transaction(Kt),
                n = await t.objectStore(Kt).get(Zt(e));
            return await t.done, n
        } catch (e) {
            if (e instanceof v) S.warn(e.message);
            else {
                let t = w.create(`idb-get`, {
                    originalErrorMessage: e?.message
                });
                S.warn(t.message)
            }
        }
    }
    async function Xt(e, t) {
        try {
            let n = (await Jt()).transaction(Kt, `readwrite`);
            await n.objectStore(Kt).put(t, Zt(e)), await n.done
        } catch (e) {
            if (e instanceof v) S.warn(e.message);
            else {
                let t = w.create(`idb-set`, {
                    originalErrorMessage: e?.message
                });
                S.warn(t.message)
            }
        }
    }

    function Zt(e) {
        return `${e.name}!${e.options.appId}`
    }
    var Qt = 1024,
        $t = 30,
        en = class {
            constructor(e) {
                this.container = e, this._heartbeatsCache = null;
                let t = this.container.getProvider(`app`).getImmediate();
                this._storage = new rn(t), this._heartbeatsCachePromise = this._storage.read().then(e => (this._heartbeatsCache = e, e))
            }
            async triggerHeartbeat() {
                try {
                    let e = this.container.getProvider(`platform-logger`).getImmediate().getPlatformInfoString(),
                        t = tn();
                    if (this._heartbeatsCache?.heartbeats == null && (this._heartbeatsCache = await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null) || this._heartbeatsCache.lastSentHeartbeatDate === t || this._heartbeatsCache.heartbeats.some(e => e.date === t)) return;
                    if (this._heartbeatsCache.heartbeats.push({
                            date: t,
                            agent: e
                        }), this._heartbeatsCache.heartbeats.length > $t) {
                        let e = on(this._heartbeatsCache.heartbeats);
                        this._heartbeatsCache.heartbeats.splice(e, 1)
                    }
                    return this._storage.overwrite(this._heartbeatsCache)
                } catch (e) {
                    S.warn(e)
                }
            }
            async getHeartbeatsHeader() {
                try {
                    if (this._heartbeatsCache === null && await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null || this._heartbeatsCache.heartbeats.length === 0) return ``;
                    let e = tn(),
                        {
                            heartbeatsToSend: t,
                            unsentEntries: n
                        } = nn(this._heartbeatsCache.heartbeats),
                        r = s(JSON.stringify({
                            version: 2,
                            heartbeats: t
                        }));
                    return this._heartbeatsCache.lastSentHeartbeatDate = e, n.length > 0 ? (this._heartbeatsCache.heartbeats = n, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), r
                } catch (e) {
                    return S.warn(e), ``
                }
            }
        };

    function tn() {
        return new Date().toISOString().substring(0, 10)
    }

    function nn(e, t = Qt) {
        let n = [],
            r = e.slice();
        for (let i of e) {
            let e = n.find(e => e.agent === i.agent);
            if (!e) {
                if (n.push({
                        agent: i.agent,
                        dates: [i.date]
                    }), an(n) > t) {
                    n.pop();
                    break
                }
            } else if (e.dates.push(i.date), an(n) > t) {
                e.dates.pop();
                break
            }
            r = r.slice(1)
        }
        return {
            heartbeatsToSend: n,
            unsentEntries: r
        }
    }
    var rn = class {
        constructor(e) {
            this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
        }
        async runIndexedDBEnvironmentCheck() {
            return oe() ? se().then(() => !0).catch(() => !1) : !1
        }
        async read() {
            if (await this._canUseIndexedDBPromise) {
                let e = await Yt(this.app);
                return e?.heartbeats ? e : {
                    heartbeats: []
                }
            }
            return {
                heartbeats: []
            }
        }
        async overwrite(e) {
            if (await this._canUseIndexedDBPromise) {
                let t = await this.read();
                return Xt(this.app, {
                    lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? t.lastSentHeartbeatDate,
                    heartbeats: e.heartbeats
                })
            }
        }
        async add(e) {
            if (await this._canUseIndexedDBPromise) {
                let t = await this.read();
                return Xt(this.app, {
                    lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? t.lastSentHeartbeatDate,
                    heartbeats: [...t.heartbeats, ...e.heartbeats]
                })
            }
        }
    };

    function an(e) {
        return s(JSON.stringify({
            version: 2,
            heartbeats: e
        })).length
    }

    function on(e) {
        if (e.length === 0) return -1;
        let t = 0,
            n = e[0].date;
        for (let r = 1; r < e.length; r++) e[r].date < n && (n = e[r].date, t = r);
        return t
    }

    function sn(e) {
        Rt(new be(`platform-logger`, e => new et(e), `PRIVATE`)), Rt(new be(`heartbeat`, e => new en(e), `PRIVATE`)), T(nt, rt, e), T(nt, rt, `esm2020`), T(`fire-js`, ``)
    }
    sn(``), T(`firebase`, `13.4.0`, `app`);

    function cn() {
        return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
        }
    }
    var ln = cn,
        un = new le(`auth`, `Firebase`, cn()),
        dn = new je(`@firebase/auth`);

    function fn(e, ...t) {
        dn.logLevel <= b.WARN && dn.warn(`Auth (${Vt}): ${e}`, ...t)
    }

    function pn(e, ...t) {
        dn.logLevel <= b.ERROR && dn.error(`Auth (${Vt}): ${e}`, ...t)
    }

    function mn(e, ...t) {
        throw vn(e, ...t)
    }

    function hn(e, ...t) {
        return vn(e, ...t)
    }

    function gn(e, t, n) {
        return new le(`auth`, `Firebase`, {
            ...ln(),
            [t]: n
        }).create(t, {
            appName: e.name
        })
    }

    function _n(e) {
        return gn(e, `operation-not-supported-in-this-environment`, `Operations that alter the current user are not supported in conjunction with FirebaseServerApp`)
    }

    function vn(e, ...t) {
        if (typeof e != `string`) {
            let n = t[0],
                r = [...t.slice(1)];
            return r[0] && (r[0].appName = e.name), e._errorFactory.create(n, ...r)
        }
        return un.create(e, ...t)
    }

    function E(e, t, ...n) {
        if (!e) throw vn(t, ...n)
    }

    function D(e) {
        let t = `INTERNAL ASSERTION FAILED: ` + e;
        throw pn(t), Error(t)
    }

    function yn(e, t) {
        e || D(t)
    }

    function bn() {
        return xn() === `http:` || xn() === `https:`
    }

    function xn() {
        return typeof self < `u` && self.location?.protocol || null
    }

    function Sn() {
        return typeof navigator < `u` && navigator && `onLine` in navigator && typeof navigator.onLine == `boolean` && (bn() || ie() || `connection` in navigator) ? navigator.onLine : !0
    }

    function Cn() {
        if (typeof navigator > `u`) return null;
        let e = navigator;
        return e.languages && e.languages[0] || e.language || null
    }
    var wn = class {
        constructor(e, t) {
            this.shortDelay = e, this.longDelay = t, yn(t > e, `Short delay should be less than long delay!`), this.isMobile = ne() || ae()
        }
        get() {
            return Sn() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay)
        }
    };

    function Tn(e, t) {
        yn(e.emulator, `Emulator should always be set here`);
        let {
            url: n
        } = e.emulator;
        return t ? `${n}${t.startsWith(`/`)?t.slice(1):t}` : n
    }
    var En = class {
            static initialize(e, t, n) {
                this.fetchImpl = e, t && (this.headersImpl = t), n && (this.responseImpl = n)
            }
            static fetch() {
                if (this.fetchImpl) return this.fetchImpl;
                if (typeof self < `u` && `fetch` in self) return self.fetch;
                if (typeof globalThis < `u` && globalThis.fetch) return globalThis.fetch;
                if (typeof fetch < `u`) return fetch;
                D(`Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill`)
            }
            static headers() {
                if (this.headersImpl) return this.headersImpl;
                if (typeof self < `u` && `Headers` in self) return self.Headers;
                if (typeof globalThis < `u` && globalThis.Headers) return globalThis.Headers;
                if (typeof Headers < `u`) return Headers;
                D(`Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill`)
            }
            static response() {
                if (this.responseImpl) return this.responseImpl;
                if (typeof self < `u` && `Response` in self) return self.Response;
                if (typeof globalThis < `u` && globalThis.Response) return globalThis.Response;
                if (typeof Response < `u`) return Response;
                D(`Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill`)
            }
        },
        Dn = {
            CREDENTIAL_MISMATCH: `custom-token-mismatch`,
            MISSING_CUSTOM_TOKEN: `internal-error`,
            INVALID_IDENTIFIER: `invalid-email`,
            MISSING_CONTINUE_URI: `internal-error`,
            INVALID_PASSWORD: `wrong-password`,
            MISSING_PASSWORD: `missing-password`,
            INVALID_LOGIN_CREDENTIALS: `invalid-credential`,
            EMAIL_EXISTS: `email-already-in-use`,
            PASSWORD_LOGIN_DISABLED: `operation-not-allowed`,
            INVALID_IDP_RESPONSE: `invalid-credential`,
            INVALID_PENDING_TOKEN: `invalid-credential`,
            FEDERATED_USER_ID_ALREADY_LINKED: `credential-already-in-use`,
            MISSING_REQ_TYPE: `internal-error`,
            EMAIL_NOT_FOUND: `user-not-found`,
            RESET_PASSWORD_EXCEED_LIMIT: `too-many-requests`,
            EXPIRED_OOB_CODE: `expired-action-code`,
            INVALID_OOB_CODE: `invalid-action-code`,
            MISSING_OOB_CODE: `internal-error`,
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: `requires-recent-login`,
            INVALID_ID_TOKEN: `invalid-user-token`,
            TOKEN_EXPIRED: `user-token-expired`,
            USER_NOT_FOUND: `user-token-expired`,
            TOO_MANY_ATTEMPTS_TRY_LATER: `too-many-requests`,
            PASSWORD_DOES_NOT_MEET_REQUIREMENTS: `password-does-not-meet-requirements`,
            INVALID_CODE: `invalid-verification-code`,
            INVALID_SESSION_INFO: `invalid-verification-id`,
            INVALID_TEMPORARY_PROOF: `invalid-credential`,
            MISSING_SESSION_INFO: `missing-verification-id`,
            SESSION_EXPIRED: `code-expired`,
            MISSING_ANDROID_PACKAGE_NAME: `missing-android-pkg-name`,
            UNAUTHORIZED_DOMAIN: `unauthorized-continue-uri`,
            INVALID_OAUTH_CLIENT_ID: `invalid-oauth-client-id`,
            ADMIN_ONLY_OPERATION: `admin-restricted-operation`,
            INVALID_MFA_PENDING_CREDENTIAL: `invalid-multi-factor-session`,
            MFA_ENROLLMENT_NOT_FOUND: `multi-factor-info-not-found`,
            MISSING_MFA_ENROLLMENT_ID: `missing-multi-factor-info`,
            MISSING_MFA_PENDING_CREDENTIAL: `missing-multi-factor-session`,
            SECOND_FACTOR_EXISTS: `second-factor-already-in-use`,
            SECOND_FACTOR_LIMIT_EXCEEDED: `maximum-second-factor-count-exceeded`,
            BLOCKING_FUNCTION_ERROR_RESPONSE: `internal-error`,
            RECAPTCHA_NOT_ENABLED: `recaptcha-not-enabled`,
            MISSING_RECAPTCHA_TOKEN: `missing-recaptcha-token`,
            INVALID_RECAPTCHA_TOKEN: `invalid-recaptcha-token`,
            INVALID_RECAPTCHA_ACTION: `invalid-recaptcha-action`,
            MISSING_CLIENT_TYPE: `missing-client-type`,
            MISSING_RECAPTCHA_VERSION: `missing-recaptcha-version`,
            INVALID_RECAPTCHA_VERSION: `invalid-recaptcha-version`,
            INVALID_REQ_TYPE: `invalid-req-type`
        },
        On = [`/v1/accounts:signInWithCustomToken`, `/v1/accounts:signInWithEmailLink`, `/v1/accounts:signInWithIdp`, `/v1/accounts:signInWithPassword`, `/v1/accounts:signInWithPhoneNumber`, `/v1/token`],
        kn = new wn(3e4, 6e4);

    function An(e, t) {
        return e.tenantId && !t.tenantId ? {
            ...t,
            tenantId: e.tenantId
        } : t
    }
    async function jn(e, t, n, r, i = {}) {
        return Mn(e, i, async () => {
            let i = {},
                a = {};
            r && (t === `GET` ? a = r : i = {
                body: JSON.stringify(r)
            });
            let o = pe({
                    ...a,
                    key: e.config.apiKey
                }).slice(1),
                s = await e._getAdditionalHeaders();
            s[`Content-Type`] = `application/json`, e.languageCode && (s[`X-Firebase-Locale`] = e.languageCode);
            let c = {
                method: t,
                headers: s,
                ...i
            };
            return re() || (c.referrerPolicy = `strict-origin-when-cross-origin`), e.emulatorConfig && ve(e.emulatorConfig.host) && (c.credentials = `include`), En.fetch()(await Pn(e, e.config.apiHost, n, o), c)
        })
    }
    async function Mn(e, t, n) {
        e._canInitEmulator = !1;
        let r = {
            ...Dn,
            ...t
        };
        try {
            let t = new Fn(e),
                i = await Promise.race([n(), t.promise]);
            t.clearNetworkTimeout();
            let a = await i.json();
            if (`needConfirmation` in a) throw In(e, `account-exists-with-different-credential`, a);
            if (i.ok && !(`errorMessage` in a)) return a;
            {
                let [t, n] = (i.ok ? a.errorMessage : a.error.message).split(` : `);
                if (t === `FEDERATED_USER_ID_ALREADY_LINKED`) throw In(e, `credential-already-in-use`, a);
                if (t === `EMAIL_EXISTS`) throw In(e, `email-already-in-use`, a);
                if (t === `USER_DISABLED`) throw In(e, `user-disabled`, a);
                let o = r[t] || t.toLowerCase().replace(/[_\s]+/g, `-`);
                if (n) throw gn(e, o, n);
                mn(e, o)
            }
        } catch (t) {
            if (t instanceof v) throw t;
            mn(e, `network-request-failed`, {
                message: String(t)
            })
        }
    }
    async function Nn(e, t, n, r, i = {}) {
        let a = await jn(e, t, n, r, i);
        return `mfaPendingCredential` in a && mn(e, `multi-factor-auth-required`, {
            _serverResponse: a
        }), a
    }
    async function Pn(e, t, n, r) {
        let i = `${t}${n}?${r}`,
            a = e,
            o = a.config.emulator ? Tn(e.config, i) : `${e.config.apiScheme}://${i}`;
        return On.includes(n) && (await a._persistenceManagerAvailable, a._getPersistenceType() === `COOKIE`) ? a._getPersistence()._getFinalTarget(o).toString() : o
    }
    var Fn = class {
        clearNetworkTimeout() {
            clearTimeout(this.timer)
        }
        constructor(e) {
            this.auth = e, this.timer = null, this.promise = new Promise((e, t) => {
                this.timer = setTimeout(() => t(hn(this.auth, `network-request-failed`)), kn.get())
            })
        }
    };

    function In(e, t, n) {
        let r = {
            appName: e.name
        };
        n.email && (r.email = n.email), n.phoneNumber && (r.phoneNumber = n.phoneNumber);
        let i = hn(e, t, r);
        return i.customData._tokenResponse = n, i
    }
    async function Ln(e, t) {
        return jn(e, `POST`, `/v1/accounts:delete`, t)
    }
    async function Rn(e, t) {
        return jn(e, `POST`, `/v1/accounts:lookup`, t)
    }

    function zn(e) {
        if (e) try {
            let t = new Date(Number(e));
            if (!isNaN(t.getTime())) return t.toUTCString()
        } catch {}
    }
    async function Bn(e, t = !1) {
        let n = y(e),
            r = await n.getIdToken(t),
            i = Hn(r);
        E(i && i.exp && i.auth_time && i.iat, n.auth, `internal-error`);
        let a = typeof i.firebase == `object` ? i.firebase : void 0,
            o = a?.sign_in_provider;
        return {
            claims: i,
            token: r,
            authTime: zn(Vn(i.auth_time)),
            issuedAtTime: zn(Vn(i.iat)),
            expirationTime: zn(Vn(i.exp)),
            signInProvider: o || null,
            signInSecondFactor: a?.sign_in_second_factor || null
        }
    }

    function Vn(e) {
        return Number(e) * 1e3
    }

    function Hn(e) {
        let [t, n, r] = e.split(`.`);
        if (t === void 0 || n === void 0 || r === void 0) return pn(`JWT malformed, contained fewer than 3 sections`), null;
        try {
            let e = c(n);
            return e ? JSON.parse(e) : (pn(`Failed to decode base64 JWT payload`), null)
        } catch (e) {
            return pn(`Caught error parsing JWT payload as JSON`, e?.toString()), null
        }
    }

    function Un(e) {
        let t = Hn(e);
        return E(t, `internal-error`), E(t.exp !== void 0, `internal-error`), E(t.iat !== void 0, `internal-error`), Number(t.exp) - Number(t.iat)
    }
    async function Wn(e, t, n = !1) {
        if (n) return t;
        try {
            return await t
        } catch (t) {
            throw Gn(t) && e.auth.currentUser === e && await e.auth.signOut(), t
        }
    }

    function Gn(e) {
        return e instanceof v ? e.code === `auth/user-disabled` || e.code === `auth/user-token-expired` : !1
    }
    var Kn = class {
            constructor(e) {
                this.user = e, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
            }
            _start() {
                this.isRunning || (this.isRunning = !0, this.schedule())
            }
            _stop() {
                this.isRunning && (this.isRunning = !1, this.timerId !== null && clearTimeout(this.timerId))
            }
            getInterval(e) {
                if (e) {
                    let e = this.errorBackoff;
                    return this.errorBackoff = Math.min(this.errorBackoff * 2, 96e4), e
                } {
                    this.errorBackoff = 3e4;
                    let e = (this.user.stsTokenManager.expirationTime ?? 0) - Date.now() - 3e5;
                    return Math.max(0, e)
                }
            }
            schedule(e = !1) {
                if (!this.isRunning) return;
                let t = this.getInterval(e);
                this.timerId = setTimeout(async () => {
                    await this.iteration()
                }, t)
            }
            async iteration() {
                try {
                    await this.user.getIdToken(!0)
                } catch (e) {
                    e?.code === `auth/network-request-failed` && this.schedule(!0);
                    return
                }
                this.schedule()
            }
        },
        qn = class {
            constructor(e, t) {
                this.createdAt = e, this.lastLoginAt = t, this._initializeTime()
            }
            _initializeTime() {
                this.lastSignInTime = zn(this.lastLoginAt), this.creationTime = zn(this.createdAt)
            }
            _copy(e) {
                this.createdAt = e.createdAt, this.lastLoginAt = e.lastLoginAt, this._initializeTime()
            }
            toJSON() {
                return {
                    createdAt: this.createdAt,
                    lastLoginAt: this.lastLoginAt
                }
            }
        };
    async function Jn(e) {
        let t = e.auth,
            n = await Wn(e, Rn(t, {
                idToken: await e.getIdToken()
            }));
        E(n?.users.length, t, `internal-error`);
        let r = n.users[0];
        e._notifyReloadListener(r);
        let i = r.providerUserInfo?.length ? Zn(r.providerUserInfo) : [],
            a = Xn(e.providerData, i),
            o = e.isAnonymous,
            s = !(e.email && r.passwordHash) && !a?.length,
            c = o ? s : !1,
            l = {
                uid: r.localId,
                displayName: r.displayName || null,
                photoURL: r.photoUrl || null,
                email: r.email || null,
                emailVerified: r.emailVerified || !1,
                phoneNumber: r.phoneNumber || null,
                tenantId: r.tenantId || null,
                providerData: a,
                metadata: new qn(r.createdAt, r.lastLoginAt),
                isAnonymous: c
            };
        Object.assign(e, l)
    }
    async function Yn(e) {
        let t = y(e);
        await Jn(t), await t.auth._persistUserIfCurrent(t), t.auth._notifyListenersIfCurrent(t)
    }

    function Xn(e, t) {
        return [...e.filter(e => !t.some(t => t.providerId === e.providerId)), ...t]
    }

    function Zn(e) {
        return e.map(({
            providerId: e,
            ...t
        }) => ({
            providerId: e,
            uid: t.rawId || ``,
            displayName: t.displayName || null,
            email: t.email || null,
            phoneNumber: t.phoneNumber || null,
            photoURL: t.photoUrl || null
        }))
    }
    async function Qn(e, t) {
        let n = await Mn(e, {}, async () => {
            let n = pe({
                    grant_type: `refresh_token`,
                    refresh_token: t
                }).slice(1),
                {
                    tokenApiHost: r,
                    apiKey: i
                } = e.config,
                a = await Pn(e, r, `/v1/token`, `key=${i}`),
                o = await e._getAdditionalHeaders();
            o[`Content-Type`] = `application/x-www-form-urlencoded`;
            let s = {
                method: `POST`,
                headers: o,
                body: n
            };
            return e.emulatorConfig && ve(e.emulatorConfig.host) && (s.credentials = `include`), En.fetch()(a, s)
        });
        return {
            accessToken: n.access_token,
            expiresIn: n.expires_in,
            refreshToken: n.refresh_token
        }
    }
    async function $n(e, t) {
        return jn(e, `POST`, `/v2/accounts:revokeToken`, An(e, t))
    }
    var er = class e {
        constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
        }
        get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e5
        }
        updateFromServerResponse(e) {
            E(e.idToken, `internal-error`), E(e.idToken !== void 0, `internal-error`), E(e.refreshToken !== void 0, `internal-error`);
            let t = `expiresIn` in e && e.expiresIn !== void 0 ? Number(e.expiresIn) : Un(e.idToken);
            this.updateTokensAndExpiration(e.idToken, e.refreshToken, t)
        }
        updateFromIdToken(e) {
            E(e.length !== 0, `internal-error`);
            let t = Un(e);
            this.updateTokensAndExpiration(e, null, t)
        }
        async getToken(e, t = !1) {
            return !t && this.accessToken && !this.isExpired ? this.accessToken : (E(this.refreshToken, e, `user-token-expired`), this.refreshToken ? (await this.refresh(e, this.refreshToken), this.accessToken) : null)
        }
        clearRefreshToken() {
            this.refreshToken = null
        }
        async refresh(e, t) {
            let {
                accessToken: n,
                refreshToken: r,
                expiresIn: i
            } = await Qn(e, t);
            this.updateTokensAndExpiration(n, r, Number(i))
        }
        updateTokensAndExpiration(e, t, n) {
            this.refreshToken = t || null, this.accessToken = e || null, this.expirationTime = Date.now() + n * 1e3
        }
        static fromJSON(t, n) {
            let {
                refreshToken: r,
                accessToken: i,
                expirationTime: a
            } = n, o = new e;
            return r && (E(typeof r == `string`, `internal-error`, {
                appName: t
            }), o.refreshToken = r), i && (E(typeof i == `string`, `internal-error`, {
                appName: t
            }), o.accessToken = i), a && (E(typeof a == `number`, `internal-error`, {
                appName: t
            }), o.expirationTime = a), o
        }
        toJSON() {
            return {
                refreshToken: this.refreshToken,
                accessToken: this.accessToken,
                expirationTime: this.expirationTime
            }
        }
        _assign(e) {
            this.accessToken = e.accessToken, this.refreshToken = e.refreshToken, this.expirationTime = e.expirationTime
        }
        _clone() {
            return Object.assign(new e, this.toJSON())
        }
        _performRefresh() {
            return D(`not implemented`)
        }
    };

    function tr(e, t) {
        E(typeof e == `string` || e === void 0, `internal-error`, {
            appName: t
        })
    }
    var nr = class e {
            constructor({
                uid: e,
                auth: t,
                stsTokenManager: n,
                ...r
            }) {
                this.providerId = `firebase`, this.proactiveRefresh = new Kn(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = t, this.stsTokenManager = n, this.accessToken = n.accessToken, this.displayName = r.displayName || null, this.email = r.email || null, this.emailVerified = r.emailVerified || !1, this.phoneNumber = r.phoneNumber || null, this.photoURL = r.photoURL || null, this.isAnonymous = r.isAnonymous || !1, this.tenantId = r.tenantId || null, this.providerData = r.providerData ? [...r.providerData] : [], this.metadata = new qn(r.createdAt || void 0, r.lastLoginAt || void 0)
            }
            async getIdToken(e) {
                let t = await Wn(this, this.stsTokenManager.getToken(this.auth, e));
                return E(t, this.auth, `internal-error`), this.accessToken !== t && (this.accessToken = t, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), t
            }
            getIdTokenResult(e) {
                return Bn(this, e)
            }
            reload() {
                return Yn(this)
            }
            _assign(e) {
                this !== e && (E(this.uid === e.uid, this.auth, `internal-error`), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map(e => ({
                    ...e
                })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager))
            }
            _clone(t) {
                let n = new e({
                    ...this,
                    auth: t,
                    stsTokenManager: this.stsTokenManager._clone()
                });
                return n.metadata._copy(this.metadata), n
            }
            _onReload(e) {
                E(!this.reloadListener, this.auth, `internal-error`), this.reloadListener = e, this.reloadUserInfo &&= (this._notifyReloadListener(this.reloadUserInfo), null)
            }
            _notifyReloadListener(e) {
                this.reloadListener ? this.reloadListener(e) : this.reloadUserInfo = e
            }
            _startProactiveRefresh() {
                this.proactiveRefresh._start()
            }
            _stopProactiveRefresh() {
                this.proactiveRefresh._stop()
            }
            async _updateTokensIfNecessary(e, t = !1) {
                let n = !1;
                e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), n = !0), t && await Jn(this), await this.auth._persistUserIfCurrent(this), n && this.auth._notifyListenersIfCurrent(this)
            }
            async delete() {
                if (C(this.auth.app)) return Promise.reject(_n(this.auth));
                let e = await this.getIdToken();
                return await Wn(this, Ln(this.auth, {
                    idToken: e
                })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
            }
            toJSON() {
                return {
                    uid: this.uid,
                    email: this.email || void 0,
                    emailVerified: this.emailVerified,
                    displayName: this.displayName || void 0,
                    isAnonymous: this.isAnonymous,
                    photoURL: this.photoURL || void 0,
                    phoneNumber: this.phoneNumber || void 0,
                    tenantId: this.tenantId || void 0,
                    providerData: this.providerData.map(e => ({
                        ...e
                    })),
                    stsTokenManager: this.stsTokenManager.toJSON(),
                    _redirectEventId: this._redirectEventId,
                    ...this.metadata.toJSON(),
                    apiKey: this.auth.config.apiKey,
                    appName: this.auth.name
                }
            }
            get refreshToken() {
                return this.stsTokenManager.refreshToken || ``
            }
            static _fromJSON(t, n) {
                let r = n.displayName ?? void 0,
                    i = n.email ?? void 0,
                    a = n.phoneNumber ?? void 0,
                    o = n.photoURL ?? void 0,
                    s = n.tenantId ?? void 0,
                    c = n._redirectEventId ?? void 0,
                    l = n.createdAt ?? void 0,
                    u = n.lastLoginAt ?? void 0,
                    {
                        uid: d,
                        emailVerified: f,
                        isAnonymous: ee,
                        providerData: p,
                        stsTokenManager: m
                    } = n;
                E(d && m, t, `internal-error`);
                let h = er.fromJSON(this.name, m);
                E(typeof d == `string`, t, `internal-error`), tr(r, t.name), tr(i, t.name), E(typeof f == `boolean`, t, `internal-error`), E(typeof ee == `boolean`, t, `internal-error`), tr(a, t.name), tr(o, t.name), tr(s, t.name), tr(c, t.name), tr(l, t.name), tr(u, t.name);
                let g = new e({
                    uid: d,
                    auth: t,
                    email: i,
                    emailVerified: f,
                    displayName: r,
                    isAnonymous: ee,
                    photoURL: o,
                    phoneNumber: a,
                    tenantId: s,
                    stsTokenManager: h,
                    createdAt: l,
                    lastLoginAt: u
                });
                return p && Array.isArray(p) && (g.providerData = p.map(e => ({
                    ...e
                }))), c && (g._redirectEventId = c), g
            }
            static async _fromIdTokenResponse(t, n, r = !1) {
                let i = new er;
                i.updateFromServerResponse(n);
                let a = new e({
                    uid: n.localId,
                    auth: t,
                    stsTokenManager: i,
                    isAnonymous: r
                });
                return await Jn(a), a
            }
            static async _fromGetAccountInfoResponse(t, n, r) {
                let i = n.users[0];
                E(i.localId !== void 0, `internal-error`);
                let a = i.providerUserInfo === void 0 ? [] : Zn(i.providerUserInfo),
                    o = !(i.email && i.passwordHash) && !a?.length,
                    s = new er;
                s.updateFromIdToken(r);
                let c = new e({
                        uid: i.localId,
                        auth: t,
                        stsTokenManager: s,
                        isAnonymous: o
                    }),
                    l = {
                        uid: i.localId,
                        displayName: i.displayName || null,
                        photoURL: i.photoUrl || null,
                        email: i.email || null,
                        emailVerified: i.emailVerified || !1,
                        phoneNumber: i.phoneNumber || null,
                        tenantId: i.tenantId || null,
                        providerData: a,
                        metadata: new qn(i.createdAt, i.lastLoginAt),
                        isAnonymous: !(i.email && i.passwordHash) && !a?.length
                    };
                return Object.assign(c, l), c
            }
        },
        rr = new Map;

    function ir(e) {
        yn(e instanceof Function, `Expected a class definition`);
        let t = rr.get(e);
        return t ? (yn(t instanceof e, `Instance stored in cache mismatched with class`), t) : (t = new e, rr.set(e, t), t)
    }
    var ar = class {
        constructor() {
            this.type = `NONE`, this.storage = {}
        }
        async _isAvailable() {
            return !0
        }
        async _set(e, t) {
            this.storage[e] = t
        }
        async _get(e) {
            let t = this.storage[e];
            return t === void 0 ? null : t
        }
        async _remove(e) {
            delete this.storage[e]
        }
        _addListener(e, t) {}
        _removeListener(e, t) {}
    };
    ar.type = `NONE`;
    var or = ar;

    function sr(e, t, n) {
        return `firebase:${e}:${t}:${n}`
    }
    var cr = class e {
        constructor(e, t, n) {
            this.persistence = e, this.auth = t, this.userKey = n;
            let {
                config: r,
                name: i
            } = this.auth;
            this.fullUserKey = sr(this.userKey, r.apiKey, i), this.fullPersistenceKey = sr(`persistence`, r.apiKey, i), this.boundEventHandler = t._onStorageEvent.bind(t);
            try {
                this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
            } catch {}
        }
        setCurrentUser(e) {
            return this.persistence._set(this.fullUserKey, e.toJSON())
        }
        async getCurrentUser() {
            let e = await this.persistence._get(this.fullUserKey);
            if (!e) return null;
            if (typeof e == `string`) {
                let t = await Rn(this.auth, {
                    idToken: e
                }).catch(() => void 0);
                return t ? nr._fromGetAccountInfoResponse(this.auth, t, e) : null
            }
            return nr._fromJSON(this.auth, e)
        }
        removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
        }
        savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
        }
        async setPersistence(e) {
            if (this.persistence === e) return;
            let t = await this.getCurrentUser();
            if (await this.removeCurrentUser(), this.persistence = e, t) return this.setCurrentUser(t)
        }
        delete() {
            try {
                this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
            } catch {}
        }
        static async create(t, n, r = `authUser`) {
            if (!n.length) return new e(ir(or), t, r);
            let i = sr(r, t.config.apiKey, t.name),
                a = null,
                o = null,
                s = new Set;
            for (let e of n) {
                let n = null;
                try {
                    n = await e._get(i)
                } catch {
                    s.add(e);
                    continue
                }
                try {
                    if (n) {
                        let r;
                        if (typeof n == `string`) {
                            let e = await Rn(t, {
                                idToken: n
                            }).catch(() => void 0);
                            if (!e) break;
                            r = await nr._fromGetAccountInfoResponse(t, e, n)
                        } else r = nr._fromJSON(t, n);
                        a = r, o = e;
                        break
                    }
                } catch {}
            }
            let c = (await Promise.all(n.map(async e => {
                    try {
                        if (await e._isAvailable()) return e;
                        e._lastProbeTimedOut && s.add(e)
                    } catch {
                        return
                    }
                }))).filter(e => e),
                l = c[0] || ir(or),
                u = null;
            o && a && (o !== l && (u = a), l = o);
            let d = c.filter(e => e._shouldAllowMigration);
            return !l._shouldAllowMigration || !d.length || (l = d[0], u && await l._set(i, u.toJSON()), await Promise.all(n.map(async e => {
                if (e !== l && !s.has(e)) try {
                    await e._remove(i)
                } catch {}
            }))), new e(l, t, r)
        }
    };

    function lr(e) {
        let t = e.toLowerCase();
        if (t.includes(`opera/`) || t.includes(`opr/`) || t.includes(`opios/`)) return `Opera`;
        if (pr(t)) return `IEMobile`;
        if (t.includes(`msie`) || t.includes(`trident/`)) return `IE`;
        if (t.includes(`edge/`)) return `Edge`;
        if (ur(t)) return `Firefox`;
        if (t.includes(`silk/`)) return `Silk`;
        if (hr(t)) return `Blackberry`;
        if (gr(t)) return `Webos`;
        if (dr(t)) return `Safari`;
        if ((t.includes(`chrome/`) || fr(t)) && !t.includes(`edge/`)) return `Chrome`;
        if (mr(t)) return `Android`;
        {
            let t = e.match(/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/);
            if (t?.length === 2) return t[1]
        }
        return `Other`
    }

    function ur(e = _()) {
        return /firefox\//i.test(e)
    }

    function dr(e = _()) {
        let t = e.toLowerCase();
        return t.includes(`safari/`) && !t.includes(`chrome/`) && !t.includes(`crios/`) && !t.includes(`android`)
    }

    function fr(e = _()) {
        return /crios\//i.test(e)
    }

    function pr(e = _()) {
        return /iemobile/i.test(e)
    }

    function mr(e = _()) {
        return /android/i.test(e)
    }

    function hr(e = _()) {
        return /blackberry/i.test(e)
    }

    function gr(e = _()) {
        return /webos/i.test(e)
    }

    function _r(e, t = []) {
        let n;
        switch (e) {
            case `Browser`:
                n = lr(_());
                break;
            case `Worker`:
                n = `${lr(_())}-${e}`;
                break;
            default:
                n = e
        }
        let r = t.length ? t.join(`,`) : `FirebaseCore-web`;
        return `${n}/JsCore/${Vt}/${r}`
    }
    var vr = class {
        constructor(e) {
            this.auth = e, this.queue = []
        }
        pushCallback(e, t) {
            let n = t => new Promise((n, r) => {
                try {
                    n(e(t))
                } catch (e) {
                    r(e)
                }
            });
            n.onAbort = t, this.queue.push(n);
            let r = this.queue.length - 1;
            return () => {
                this.queue[r] = () => Promise.resolve()
            }
        }
        async runMiddleware(e) {
            if (this.auth.currentUser === e) return;
            let t = [];
            try {
                for (let n of this.queue) await n(e), n.onAbort && t.push(n.onAbort)
            } catch (e) {
                t.reverse();
                for (let e of t) try {
                    e()
                } catch {}
                throw this.auth._errorFactory.create(`login-blocked`, {
                    originalMessage: e?.message
                })
            }
        }
    };
    async function yr(e, t = {}) {
        return jn(e, `GET`, `/v2/passwordPolicy`, An(e, t))
    }
    var br = 6,
        xr = class {
            constructor(e) {
                let t = e.customStrengthOptions;
                this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = t.minPasswordLength ?? br, t.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = t.maxPasswordLength), t.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = t.containsLowercaseCharacter), t.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = t.containsUppercaseCharacter), t.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = t.containsNumericCharacter), t.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = t.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, this.enforcementState === `ENFORCEMENT_STATE_UNSPECIFIED` && (this.enforcementState = `OFF`), this.allowedNonAlphanumericCharacters = e.allowedNonAlphanumericCharacters?.join(``) ?? ``, this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1, this.schemaVersion = e.schemaVersion
            }
            validatePassword(e) {
                let t = {
                    isValid: !0,
                    passwordPolicy: this
                };
                return this.validatePasswordLengthOptions(e, t), this.validatePasswordCharacterOptions(e, t), t.isValid &&= t.meetsMinPasswordLength ?? !0, t.isValid &&= t.meetsMaxPasswordLength ?? !0, t.isValid &&= t.containsLowercaseLetter ?? !0, t.isValid &&= t.containsUppercaseLetter ?? !0, t.isValid &&= t.containsNumericCharacter ?? !0, t.isValid &&= t.containsNonAlphanumericCharacter ?? !0, t
            }
            validatePasswordLengthOptions(e, t) {
                let n = this.customStrengthOptions.minPasswordLength,
                    r = this.customStrengthOptions.maxPasswordLength;
                n && (t.meetsMinPasswordLength = e.length >= n), r && (t.meetsMaxPasswordLength = e.length <= r)
            }
            validatePasswordCharacterOptions(e, t) {
                this.updatePasswordCharacterOptionsStatuses(t, !1, !1, !1, !1);
                let n;
                for (let r = 0; r < e.length; r++) n = e.charAt(r), this.updatePasswordCharacterOptionsStatuses(t, n >= `a` && n <= `z`, n >= `A` && n <= `Z`, n >= `0` && n <= `9`, this.allowedNonAlphanumericCharacters.includes(n))
            }
            updatePasswordCharacterOptionsStatuses(e, t, n, r, i) {
                this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter ||= t), this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter ||= n), this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter ||= r), this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter ||= i)
            }
        },
        Sr = class {
            constructor(e, t, n, r) {
                this.app = e, this.heartbeatServiceProvider = t, this.appCheckServiceProvider = n, this.config = r, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new wr(this), this.idTokenSubscription = new wr(this), this.beforeStateQueue = new vr(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = un, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
                    appVerificationDisabledForTesting: !1
                }, this.frameworks = [], this.name = e.name, this.clientVersion = r.sdkClientVersion, this._persistenceManagerAvailable = new Promise(e => this._resolvePersistenceManagerAvailable = e)
            }
            _initializeWithPersistence(e, t) {
                return t && (this._popupRedirectResolver = ir(t)), this._initializationPromise = this.queue(async () => {
                    if (!this._deleted) {
                        try {
                            this.persistenceManager = await cr.create(this, e)
                        } catch (e) {
                            fn(`Failed to initialize persistence: ${e}`), this.persistenceManager = await cr.create(this, [])
                        } finally {
                            this._resolvePersistenceManagerAvailable?.()
                        }
                        if (!this._deleted) {
                            if (this._popupRedirectResolver?._shouldInitProactively) try {
                                await this._popupRedirectResolver._initialize(this)
                            } catch {}
                            try {
                                await this.initializeCurrentUser(t)
                            } catch (e) {
                                fn(`Failed to initialize current user: ${e}`)
                            }
                            this.lastNotifiedUid = this.currentUser?.uid || null, this._deleted || (this._isInitialized = !0)
                        }
                    }
                }), this._initializationPromise
            }
            async _onStorageEvent() {
                if (this._deleted) return;
                let e = await this.assertedPersistence.getCurrentUser();
                (this.currentUser || e) && (this.currentUser && e && this.currentUser.uid === e.uid ? (this._currentUser._assign(e), await this.currentUser.getIdToken()) : await this._updateCurrentUser(e, !0))
            }
            async initializeCurrentUserFromIdToken(e) {
                try {
                    let t = await Rn(this, {
                            idToken: e
                        }),
                        n = await nr._fromGetAccountInfoResponse(this, t, e);
                    await this.directlySetCurrentUser(n)
                } catch (e) {
                    console.warn(`FirebaseServerApp could not login user with provided authIdToken: `, e), await this.directlySetCurrentUser(null)
                }
            }
            async initializeCurrentUser(e) {
                if (C(this.app)) {
                    let e = this.app.settings.authIdToken;
                    return e ? new Promise(t => {
                        setTimeout(() => this.initializeCurrentUserFromIdToken(e).then(t, t))
                    }) : this.directlySetCurrentUser(null)
                }
                let t = await this.assertedPersistence.getCurrentUser(),
                    n = t,
                    r = !1;
                if (e && this.config.authDomain) {
                    await this.getOrInitRedirectPersistenceManager();
                    let t = this.redirectUser?._redirectEventId,
                        i = n?._redirectEventId,
                        a = await this.tryRedirectSignIn(e);
                    (!t || t === i) && a?.user && (n = a.user, r = !0)
                }
                if (!n) return this.directlySetCurrentUser(null);
                if (!n._redirectEventId) {
                    if (r) try {
                        await this.beforeStateQueue.runMiddleware(n)
                    } catch (e) {
                        n = t, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(e))
                    }
                    return n ? this.reloadAndSetCurrentUserOrClear(n) : this.directlySetCurrentUser(null)
                }
                return E(this._popupRedirectResolver, this, `argument-error`), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === n._redirectEventId ? this.directlySetCurrentUser(n) : this.reloadAndSetCurrentUserOrClear(n)
            }
            async tryRedirectSignIn(e) {
                let t = null;
                try {
                    t = await this._popupRedirectResolver._completeRedirectFn(this, e, !0)
                } catch {
                    await this._setRedirectUser(null)
                }
                return t
            }
            async reloadAndSetCurrentUserOrClear(e) {
                try {
                    await Jn(e)
                } catch (e) {
                    if (Gn(e)) return this.directlySetCurrentUser(null)
                }
                return this.directlySetCurrentUser(e)
            }
            useDeviceLanguage() {
                this.languageCode = Cn()
            }
            async _delete() {
                this._deleted = !0
            }
            async updateCurrentUser(e) {
                if (C(this.app)) return Promise.reject(_n(this));
                let t = e ? y(e) : null;
                return t && E(t.auth.config.apiKey === this.config.apiKey, this, `invalid-user-token`), this._updateCurrentUser(t && t._clone(this))
            }
            async _updateCurrentUser(e, t = !1) {
                if (!this._deleted) return e && E(this.tenantId === e.tenantId, this, `tenant-id-mismatch`), t || await this.beforeStateQueue.runMiddleware(e), this.queue(async () => {
                    await this.directlySetCurrentUser(e), this.notifyAuthListeners()
                })
            }
            async signOut() {
                return C(this.app) ? Promise.reject(_n(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0))
            }
            setPersistence(e) {
                return C(this.app) ? Promise.reject(_n(this)) : this.queue(async () => {
                    await this.assertedPersistence.setPersistence(ir(e))
                })
            }
            _getRecaptchaConfig() {
                return this.tenantId == null ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
            }
            async validatePassword(e) {
                this._getPasswordPolicyInternal() || await this._updatePasswordPolicy();
                let t = this._getPasswordPolicyInternal();
                return t.schemaVersion === this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? t.validatePassword(e) : Promise.reject(this._errorFactory.create(`unsupported-password-policy-schema-version`, {}))
            }
            _getPasswordPolicyInternal() {
                return this.tenantId === null ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId]
            }
            async _updatePasswordPolicy() {
                let e = new xr(await yr(this));
                this.tenantId === null ? this._projectPasswordPolicy = e : this._tenantPasswordPolicies[this.tenantId] = e
            }
            _getPersistenceType() {
                return this.assertedPersistence.persistence.type
            }
            _getPersistence() {
                return this.assertedPersistence.persistence
            }
            _updateErrorMap(e) {
                this._errorFactory = new le(`auth`, `Firebase`, e())
            }
            onAuthStateChanged(e, t, n) {
                return this.registerStateListener(this.authStateSubscription, e, t, n)
            }
            beforeAuthStateChanged(e, t) {
                return this.beforeStateQueue.pushCallback(e, t)
            }
            onIdTokenChanged(e, t, n) {
                return this.registerStateListener(this.idTokenSubscription, e, t, n)
            }
            authStateReady() {
                return new Promise((e, t) => {
                    if (this.currentUser) e();
                    else {
                        let n = this.onAuthStateChanged(() => {
                            n(), e()
                        }, t)
                    }
                })
            }
            async revokeAccessToken(e) {
                if (this.currentUser) {
                    let t = {
                        providerId: `apple.com`,
                        tokenType: `ACCESS_TOKEN`,
                        token: e,
                        idToken: await this.currentUser.getIdToken()
                    };
                    this.tenantId != null && (t.tenantId = this.tenantId), await $n(this, t)
                }
            }
            toJSON() {
                return {
                    apiKey: this.config.apiKey,
                    authDomain: this.config.authDomain,
                    appName: this.name,
                    currentUser: this._currentUser?.toJSON()
                }
            }
            async _setRedirectUser(e, t) {
                let n = await this.getOrInitRedirectPersistenceManager(t);
                return e === null ? n.removeCurrentUser() : n.setCurrentUser(e)
            }
            async getOrInitRedirectPersistenceManager(e) {
                if (!this.redirectPersistenceManager) {
                    let t = e && ir(e) || this._popupRedirectResolver;
                    E(t, this, `argument-error`), this.redirectPersistenceManager = await cr.create(this, [ir(t._redirectPersistence)], `redirectUser`), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
                }
                return this.redirectPersistenceManager
            }
            async _redirectUserForId(e) {
                return this._isInitialized && await this.queue(async () => {}), this._currentUser?._redirectEventId === e ? this._currentUser : this.redirectUser?._redirectEventId === e ? this.redirectUser : null
            }
            async _persistUserIfCurrent(e) {
                if (e === this.currentUser) return this.queue(async () => this.directlySetCurrentUser(e))
            }
            _notifyListenersIfCurrent(e) {
                e === this.currentUser && this.notifyAuthListeners()
            }
            _key() {
                return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
            }
            _startProactiveRefresh() {
                this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
            }
            _stopProactiveRefresh() {
                this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
            }
            get _currentUser() {
                return this.currentUser
            }
            notifyAuthListeners() {
                if (!this._isInitialized) return;
                this.idTokenSubscription.next(this.currentUser);
                let e = this.currentUser?.uid ?? null;
                this.lastNotifiedUid !== e && (this.lastNotifiedUid = e, this.authStateSubscription.next(this.currentUser))
            }
            registerStateListener(e, t, n, r) {
                if (this._deleted) return () => {};
                let i = typeof t == `function` ? t : t.next.bind(t),
                    a = !1,
                    o = this._isInitialized ? Promise.resolve() : this._initializationPromise;
                if (E(o, this, `internal-error`), o.then(() => {
                        a || i(this.currentUser)
                    }).catch(e => {
                        if (!a) {
                            if (typeof t != `function` && t.error) t.error(e);
                            else if (n) n(e);
                            else throw e
                        }
                    }), typeof t == `function`) {
                    let i = e.addObserver(t, n, r);
                    return () => {
                        a = !0, i()
                    }
                } {
                    let n = e.addObserver(t);
                    return () => {
                        a = !0, n()
                    }
                }
            }
            async directlySetCurrentUser(e) {
                if (this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && e._startProactiveRefresh(), this.currentUser = e, this.persistenceManager) try {
                    e ? await this.persistenceManager.setCurrentUser(e) : await this.persistenceManager.removeCurrentUser()
                } catch (e) {
                    let t = e?.message || String(e),
                        n = gn(this, `internal-error`, `An internal AuthError has occurred: ${t}`);
                    throw n.customData = {
                        originalError: e
                    }, n
                }
            }
            queue(e) {
                return this.operations = this.operations.then(e, e), this.operations
            }
            get assertedPersistence() {
                return E(this.persistenceManager, this, `internal-error`), this.persistenceManager
            }
            _logFramework(e) {
                e && !this.frameworks.includes(e) && (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = _r(this.config.clientPlatform, this._getFrameworks()))
            }
            _getFrameworks() {
                return this.frameworks
            }
            async _getAdditionalHeaders() {
                let e = {
                    "X-Client-Version": this.clientVersion
                };
                this.app.options.appId && (e[`X-Firebase-gmpid`] = this.app.options.appId);
                let t = await this.heartbeatServiceProvider.getImmediate({
                    optional: !0
                })?.getHeartbeatsHeader();
                t && (e[`X-Firebase-Client`] = t);
                let n = await this._getAppCheckToken();
                return n && (e[`X-Firebase-AppCheck`] = n), e
            }
            async _getAppCheckToken() {
                if (C(this.app) && this.app.settings.appCheckToken) return this.app.settings.appCheckToken;
                let e = await this.appCheckServiceProvider.getImmediate({
                    optional: !0
                })?.getToken();
                return e?.error && fn(`Error while retrieving App Check token: ${e.error}`), e?.token
            }
        };

    function Cr(e) {
        return y(e)
    }
    var wr = class {
        constructor(e) {
            this.auth = e, this.observer = null, this.addObserver = me(e => this.observer = e)
        }
        get next() {
            return E(this.observer, this.auth, `internal-error`), this.observer.next.bind(this.observer)
        }
    };

    function Tr(e, t) {
        let n = zt(e, `auth`);
        if (n.isInitialized()) {
            let e = n.getImmediate();
            if (de(n.getOptions(), t ?? {})) return e;
            mn(e, `already-initialized`)
        }
        return n.initialize({
            options: t
        })
    }

    function Er(e, t) {
        let n = t?.persistence || [],
            r = (Array.isArray(n) ? n : [n]).map(ir);
        t?.errorMap && e._updateErrorMap(t.errorMap), e._initializeWithPersistence(r, t?.popupRedirectResolver)
    }

    function Dr(e, t, n) {
        let r = Cr(e);
        E(/^https?:\/\//.test(t), r, `invalid-emulator-scheme`);
        let i = !!n?.disableWarnings,
            a = Or(t),
            {
                host: o,
                port: s
            } = kr(t),
            c = s === null ? `` : `:${s}`,
            l = {
                url: `${a}//${o}${c}/`
            },
            u = Object.freeze({
                host: o,
                port: s,
                protocol: a.replace(`:`, ``),
                options: Object.freeze({
                    disableWarnings: i
                })
            });
        r._canInitEmulator ? (r.config.emulator = l, r.emulatorConfig = u, r.settings.appVerificationDisabledForTesting = !0, ve(o) ? ye(`${a}//${o}${c}`) : i || jr()) : (E(r.config.emulator && r.emulatorConfig, r, `emulator-config-failed`), E(de(l, r.config.emulator) && de(u, r.emulatorConfig), r, `emulator-config-failed`))
    }

    function Or(e) {
        let t = e.indexOf(`:`);
        return t < 0 ? `` : e.substr(0, t + 1)
    }

    function kr(e) {
        let t = Or(e),
            n = /(\/\/)?([^?#/]+)/.exec(e.substr(t.length));
        if (!n) return {
            host: ``,
            port: null
        };
        let r = n[2].split(`@`).pop() || ``,
            i = /^(\[[^\]]+\])(:|$)/.exec(r);
        if (i) {
            let e = i[1];
            return {
                host: e,
                port: Ar(r.substr(e.length + 1))
            }
        } {
            let [e, t] = r.split(`:`);
            return {
                host: e,
                port: Ar(t)
            }
        }
    }

    function Ar(e) {
        if (!e) return null;
        let t = Number(e);
        return isNaN(t) ? null : t
    }

    function jr() {
        function e() {
            let e = document.createElement(`p`),
                t = e.style;
            e.innerText = `Running in emulator mode. Do not use with production credentials.`, t.position = `fixed`, t.width = `100%`, t.backgroundColor = `#ffffff`, t.border = `.1em solid #000000`, t.color = `#b50000`, t.bottom = `0px`, t.left = `0px`, t.margin = `0px`, t.zIndex = `10000`, t.textAlign = `center`, e.classList.add(`firebase-emulator-warning`), document.body.appendChild(e)
        }
        typeof console < `u` && typeof console.info == `function` && console.info(`WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.`), typeof window < `u` && typeof document < `u` && (document.readyState === `loading` ? window.addEventListener(`DOMContentLoaded`, e) : e())
    }
    var Mr = class {
        constructor(e, t) {
            this.providerId = e, this.signInMethod = t
        }
        toJSON() {
            return D(`not implemented`)
        }
        _getIdTokenResponse(e) {
            return D(`not implemented`)
        }
        _linkToIdToken(e, t) {
            return D(`not implemented`)
        }
        _getReauthenticationResolver(e) {
            return D(`not implemented`)
        }
    };
    async function Nr(e, t) {
        return Nn(e, `POST`, `/v1/accounts:signInWithIdp`, An(e, t))
    }
    var Pr = `http://localhost`,
        Fr = class e extends Mr {
            constructor() {
                super(...arguments), this.pendingToken = null
            }
            static _fromParams(t) {
                let n = new e(t.providerId, t.signInMethod);
                return t.idToken || t.accessToken ? (t.idToken && (n.idToken = t.idToken), t.accessToken && (n.accessToken = t.accessToken), t.nonce && !t.pendingToken && (n.nonce = t.nonce), t.pendingToken && (n.pendingToken = t.pendingToken)) : t.oauthToken && t.oauthTokenSecret ? (n.accessToken = t.oauthToken, n.secret = t.oauthTokenSecret) : mn(`argument-error`), n
            }
            toJSON() {
                return {
                    idToken: this.idToken,
                    accessToken: this.accessToken,
                    secret: this.secret,
                    nonce: this.nonce,
                    pendingToken: this.pendingToken,
                    providerId: this.providerId,
                    signInMethod: this.signInMethod
                }
            }
            static fromJSON(t) {
                let {
                    providerId: n,
                    signInMethod: r,
                    ...i
                } = typeof t == `string` ? JSON.parse(t) : t;
                if (!n || !r) return null;
                let a = new e(n, r);
                return a.idToken = i.idToken || void 0, a.accessToken = i.accessToken || void 0, a.secret = i.secret, a.nonce = i.nonce, a.pendingToken = i.pendingToken || null, a
            }
            _getIdTokenResponse(e) {
                return Nr(e, this.buildRequest())
            }
            _linkToIdToken(e, t) {
                let n = this.buildRequest();
                return n.idToken = t, Nr(e, n)
            }
            _getReauthenticationResolver(e) {
                let t = this.buildRequest();
                return t.autoCreate = !1, Nr(e, t)
            }
            buildRequest() {
                let e = {
                    requestUri: Pr,
                    returnSecureToken: !0
                };
                if (this.pendingToken) e.pendingToken = this.pendingToken;
                else {
                    let t = {};
                    this.idToken && (t.id_token = this.idToken), this.accessToken && (t.access_token = this.accessToken), this.secret && (t.oauth_token_secret = this.secret), t.providerId = this.providerId, this.nonce && !this.pendingToken && (t.nonce = this.nonce), e.postBody = pe(t)
                }
                return e
            }
        },
        Ir = class {
            constructor(e) {
                this.providerId = e, this.defaultLanguageCode = null, this.customParameters = {}
            }
            setDefaultLanguage(e) {
                this.defaultLanguageCode = e
            }
            setCustomParameters(e) {
                return this.customParameters = e, this
            }
            getCustomParameters() {
                return this.customParameters
            }
        },
        Lr = class extends Ir {
            constructor() {
                super(...arguments), this.scopes = []
            }
            addScope(e) {
                return this.scopes.includes(e) || this.scopes.push(e), this
            }
            getScopes() {
                return [...this.scopes]
            }
        },
        Rr = class e extends Lr {
            constructor() {
                super(`facebook.com`)
            }
            static credential(t) {
                return Fr._fromParams({
                    providerId: e.PROVIDER_ID,
                    signInMethod: e.FACEBOOK_SIGN_IN_METHOD,
                    accessToken: t
                })
            }
            static credentialFromResult(t) {
                return e.credentialFromTaggedObject(t)
            }
            static credentialFromError(t) {
                return e.credentialFromTaggedObject(t.customData || {})
            }
            static credentialFromTaggedObject({
                _tokenResponse: t
            }) {
                if (!t || !(`oauthAccessToken` in t) || !t.oauthAccessToken) return null;
                try {
                    return e.credential(t.oauthAccessToken)
                } catch {
                    return null
                }
            }
        };
    Rr.FACEBOOK_SIGN_IN_METHOD = `facebook.com`, Rr.PROVIDER_ID = `facebook.com`;
    var zr = class e extends Lr {
        constructor() {
            super(`google.com`), this.addScope(`profile`)
        }
        static credential(t, n) {
            return Fr._fromParams({
                providerId: e.PROVIDER_ID,
                signInMethod: e.GOOGLE_SIGN_IN_METHOD,
                idToken: t,
                accessToken: n
            })
        }
        static credentialFromResult(t) {
            return e.credentialFromTaggedObject(t)
        }
        static credentialFromError(t) {
            return e.credentialFromTaggedObject(t.customData || {})
        }
        static credentialFromTaggedObject({
            _tokenResponse: t
        }) {
            if (!t) return null;
            let {
                oauthIdToken: n,
                oauthAccessToken: r
            } = t;
            if (!n && !r) return null;
            try {
                return e.credential(n, r)
            } catch {
                return null
            }
        }
    };
    zr.GOOGLE_SIGN_IN_METHOD = `google.com`, zr.PROVIDER_ID = `google.com`;
    var Br = class e extends Lr {
        constructor() {
            super(`github.com`)
        }
        static credential(t) {
            return Fr._fromParams({
                providerId: e.PROVIDER_ID,
                signInMethod: e.GITHUB_SIGN_IN_METHOD,
                accessToken: t
            })
        }
        static credentialFromResult(t) {
            return e.credentialFromTaggedObject(t)
        }
        static credentialFromError(t) {
            return e.credentialFromTaggedObject(t.customData || {})
        }
        static credentialFromTaggedObject({
            _tokenResponse: t
        }) {
            if (!t || !(`oauthAccessToken` in t) || !t.oauthAccessToken) return null;
            try {
                return e.credential(t.oauthAccessToken)
            } catch {
                return null
            }
        }
    };
    Br.GITHUB_SIGN_IN_METHOD = `github.com`, Br.PROVIDER_ID = `github.com`;
    var Vr = class e extends Lr {
        constructor() {
            super(`twitter.com`)
        }
        static credential(t, n) {
            return Fr._fromParams({
                providerId: e.PROVIDER_ID,
                signInMethod: e.TWITTER_SIGN_IN_METHOD,
                oauthToken: t,
                oauthTokenSecret: n
            })
        }
        static credentialFromResult(t) {
            return e.credentialFromTaggedObject(t)
        }
        static credentialFromError(t) {
            return e.credentialFromTaggedObject(t.customData || {})
        }
        static credentialFromTaggedObject({
            _tokenResponse: t
        }) {
            if (!t) return null;
            let {
                oauthAccessToken: n,
                oauthTokenSecret: r
            } = t;
            if (!n || !r) return null;
            try {
                return e.credential(n, r)
            } catch {
                return null
            }
        }
    };
    Vr.TWITTER_SIGN_IN_METHOD = `twitter.com`, Vr.PROVIDER_ID = `twitter.com`;
    var Hr = class e {
        constructor(e) {
            this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType
        }
        static async _fromIdTokenResponse(t, n, r, i = !1) {
            let a = await nr._fromIdTokenResponse(t, r, i),
                o = Ur(r);
            return new e({
                user: a,
                providerId: o,
                _tokenResponse: r,
                operationType: n
            })
        }
        static async _forOperation(t, n, r) {
            await t._updateTokensIfNecessary(r, !0);
            let i = Ur(r);
            return new e({
                user: t,
                providerId: i,
                _tokenResponse: r,
                operationType: n
            })
        }
    };

    function Ur(e) {
        return e.providerId ? e.providerId : `phoneNumber` in e ? `phone` : null
    }
    var Wr = class e extends v {
        constructor(t, n, r, i) {
            super(n.code, n.message), this.operationType = r, this.user = i, Object.setPrototypeOf(this, e.prototype), this.customData = {
                appName: t.name,
                tenantId: t.tenantId ?? void 0,
                _serverResponse: n.customData._serverResponse,
                operationType: r
            }
        }
        static _fromErrorAndOperation(t, n, r, i) {
            return new e(t, n, r, i)
        }
    };

    function Gr(e, t, n, r) {
        return (t === `reauthenticate` ? n._getReauthenticationResolver(e) : n._getIdTokenResponse(e)).catch(n => {
            throw n.code === `auth/multi-factor-auth-required` ? Wr._fromErrorAndOperation(e, n, t, r) : n
        })
    }
    async function Kr(e, t, n = !1) {
        if (C(e.app)) return Promise.reject(_n(e));
        let r = `signIn`,
            i = await Gr(e, r, t),
            a = await Hr._fromIdTokenResponse(e, r, i);
        return n || await e._updateCurrentUser(a.user), a
    }
    async function qr(e, t) {
        return Kr(Cr(e), t)
    }

    function Jr(e) {
        return y(e).signOut()
    }
    var Yr = `__sak`;

    function Xr(e) {
        return Promise.all(e.map(async e => {
            try {
                return {
                    fulfilled: !0,
                    value: await e
                }
            } catch (e) {
                return {
                    fulfilled: !1,
                    reason: e
                }
            }
        }))
    }
    var Zr = class e {
        constructor(e) {
            this.eventTarget = e, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
        }
        static _getInstance(t) {
            let n = this.receivers.find(e => e.isListeningto(t));
            if (n) return n;
            let r = new e(t);
            return this.receivers.push(r), r
        }
        isListeningto(e) {
            return this.eventTarget === e
        }
        async handleEvent(e) {
            let t = e,
                {
                    eventId: n,
                    eventType: r,
                    data: i
                } = t.data,
                a = this.handlersMap[r];
            if (!a?.size) return;
            t.ports[0].postMessage({
                status: `ack`,
                eventId: n,
                eventType: r
            });
            let o = await Xr(Array.from(a).map(async e => e(t.origin, i)));
            t.ports[0].postMessage({
                status: `done`,
                eventId: n,
                eventType: r,
                response: o
            })
        }
        _subscribe(e, t) {
            Object.keys(this.handlersMap).length === 0 && this.eventTarget.addEventListener(`message`, this.boundEventHandler), this.handlersMap[e] || (this.handlersMap[e] = new Set), this.handlersMap[e].add(t)
        }
        _unsubscribe(e, t) {
            this.handlersMap[e] && t && this.handlersMap[e].delete(t), t && this.handlersMap[e].size !== 0 || delete this.handlersMap[e], Object.keys(this.handlersMap).length === 0 && this.eventTarget.removeEventListener(`message`, this.boundEventHandler)
        }
    };
    Zr.receivers = [];

    function Qr(e = ``, t = 10) {
        let n = ``;
        for (let e = 0; e < t; e++) n += Math.floor(Math.random() * 10);
        return e + n
    }
    var $r = class {
        constructor(e) {
            this.target = e, this.handlers = new Set
        }
        removeMessageHandler(e) {
            e.messageChannel && (e.messageChannel.port1.removeEventListener(`message`, e.onMessage), e.messageChannel.port1.close()), this.handlers.delete(e)
        }
        async _send(e, t, n = 50) {
            let r = typeof MessageChannel < `u` ? new MessageChannel : null;
            if (!r) throw Error(`connection_unavailable`);
            let i, a;
            return new Promise((o, s) => {
                let c = Qr(``, 20);
                r.port1.start();
                let l = setTimeout(() => {
                    s(Error(`unsupported_event`))
                }, n);
                a = {
                    messageChannel: r,
                    onMessage(e) {
                        let t = e;
                        if (t.data.eventId === c) switch (t.data.status) {
                            case `ack`:
                                clearTimeout(l), i = setTimeout(() => {
                                    s(Error(`timeout`))
                                }, 3e3);
                                break;
                            case `done`:
                                clearTimeout(i), o(t.data.response);
                                break;
                            default:
                                clearTimeout(l), clearTimeout(i), s(Error(`invalid_response`))
                        }
                    }
                }, this.handlers.add(a), r.port1.addEventListener(`message`, a.onMessage), this.target.postMessage({
                    eventType: e,
                    eventId: c,
                    data: t
                }, [r.port2])
            }).finally(() => {
                a && this.removeMessageHandler(a)
            })
        }
    };

    function ei() {
        return window
    }

    function ti() {
        return ei().WorkerGlobalScope !== void 0 && typeof ei().importScripts == `function`
    }
    async function ni() {
        if (!navigator?.serviceWorker) return null;
        try {
            return (await navigator.serviceWorker.ready).active
        } catch {
            return null
        }
    }

    function ri() {
        return navigator?.serviceWorker?.controller || null
    }

    function ii() {
        return ti() ? self : null
    }
    var ai = `firebaseLocalStorageDb`,
        oi = 1,
        si = `firebaseLocalStorage`,
        ci = `fbase_key`,
        li = 800,
        ui = 3,
        di = 800,
        fi = 2500,
        pi = `DB_TIMEOUT`,
        mi = class {
            constructor(e) {
                this.request = e
            }
            toPromise(e = fi) {
                return new Promise((t, n) => {
                    let r = !1,
                        i = setTimeout(() => {
                            if (!r) {
                                r = !0;
                                try {
                                    this.request.transaction?.abort()
                                } catch {}
                                n(Error(pi))
                            }
                        }, e);
                    this.request.addEventListener(`success`, () => {
                        r || (r = !0, clearTimeout(i), t(this.request.result))
                    }), this.request.addEventListener(`error`, () => {
                        r || (r = !0, clearTimeout(i), n(this.request.error))
                    })
                })
            }
        };

    function hi(e, t) {
        return e.transaction([si], t ? `readwrite` : `readonly`).objectStore(si)
    }

    function gi() {
        return new mi(indexedDB.deleteDatabase(ai)).toPromise()
    }

    function _i() {
        let e = indexedDB.open(ai, oi);
        return new Promise((t, n) => {
            let r = !1,
                i = setTimeout(() => {
                    r || (r = !0, n(Error(pi)))
                }, fi);
            e.addEventListener(`error`, () => {
                r || (r = !0, clearTimeout(i), n(e.error))
            }), e.addEventListener(`upgradeneeded`, () => {
                let t = e.result;
                try {
                    t.createObjectStore(si, {
                        keyPath: ci
                    })
                } catch (e) {
                    r || (r = !0, clearTimeout(i), n(e))
                }
            }), e.addEventListener(`success`, async () => {
                let a = e.result;
                if (r) a.close();
                else if (clearTimeout(i), a.objectStoreNames.contains(si)) r = !0, t(a);
                else {
                    a.close();
                    try {
                        await gi();
                        let e = await _i();
                        r = !0, t(e)
                    } catch (e) {
                        r || (r = !0, n(e))
                    }
                }
            })
        })
    }
    async function vi(e, t, n, r = fi) {
        return new mi(hi(e, !0).put({
            [ci]: t,
            value: n
        })).toPromise(r)
    }
    async function yi(e, t) {
        let n = await new mi(hi(e, !1).get(t)).toPromise();
        return n === void 0 ? null : n.value
    }

    function bi(e, t, n = fi) {
        return new mi(hi(e, !0).delete(t)).toPromise(n)
    }
    var xi = class {
        registerLifecycleListeners() {
            typeof window < `u` && typeof window.addEventListener == `function` && (window.addEventListener(`pagehide`, this.onPageHide), window.addEventListener(`pageshow`, this.onPageShow))
        }
        unregisterLifecycleListeners() {
            typeof window < `u` && typeof window.removeEventListener == `function` && (window.removeEventListener(`pagehide`, this.onPageHide), window.removeEventListener(`pageshow`, this.onPageShow))
        }
        constructor() {
            this.type = `LOCAL`, this.dbPromise = null, this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.isClosing = !1, this.pendingWrites = 0, this._lastProbeTimedOut = !1, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this.onPageHide = () => {
                this.isClosing = !0, this.stopPolling(), this.dbPromise &&= (this.dbPromise.then(e => e.close()).catch(() => {}), null)
            }, this.onPageShow = () => {
                this.isClosing && (this.isClosing = !1, Object.keys(this.listeners).length > 0 && this.startPolling())
            }, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => {}, () => {})
        }
        async _openDb() {
            if (this.dbPromise) return this.dbPromise;
            let e = _i();
            return this.dbPromise = e, e.catch(() => {
                this.dbPromise === e && (this.dbPromise = null)
            }), e
        }
        async _withRetries(e) {
            let t = 0;
            for (;;) {
                let n, r = null;
                try {
                    let t = this._openDb();
                    return r = this.dbPromise, n = await t, await e(n)
                } catch (e) {
                    if (n) n.close(), r && this.dbPromise === r && (this.dbPromise = null);
                    else if (this.dbPromise && this.dbPromise === r) {
                        let e = this.dbPromise;
                        this.dbPromise = null;
                        try {
                            (await e).close()
                        } catch {}
                    }
                    if (e instanceof Error && e.message === pi || t++ > ui) throw e
                }
            }
        }
        async initializeServiceWorkerMessaging() {
            return ti() ? this.initializeReceiver() : this.initializeSender()
        }
        async initializeReceiver() {
            this.receiver = Zr._getInstance(ii()), this.receiver._subscribe(`keyChanged`, async (e, t) => ({
                keyProcessed: (await this._poll()).includes(t.key)
            })), this.receiver._subscribe(`ping`, async (e, t) => [`keyChanged`])
        }
        async initializeSender() {
            if (this.activeServiceWorker = await ni(), !this.activeServiceWorker) return;
            this.sender = new $r(this.activeServiceWorker);
            let e = await this.sender._send(`ping`, {}, 800);
            e && e[0]?.fulfilled && e[0]?.value.includes(`keyChanged`) && (this.serviceWorkerReceiverAvailable = !0)
        }
        async notifyServiceWorker(e) {
            if (this.sender && this.activeServiceWorker && ri() === this.activeServiceWorker) try {
                await this.sender._send(`keyChanged`, {
                    key: e
                }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch {}
        }
        async _isAvailable() {
            this._lastProbeTimedOut = !1;
            try {
                return indexedDB ? (await this._withRetries(async e => {
                    await vi(e, Yr, `1`, di), await bi(e, Yr, di)
                }), !0) : !1
            } catch (e) {
                this._lastProbeTimedOut = e instanceof Error && e.message === pi
            }
            return !1
        }
        async _withPendingWrite(e) {
            this.pendingWrites++;
            try {
                await e()
            } finally {
                this.pendingWrites--
            }
        }
        async _set(e, t) {
            return this._withPendingWrite(async () => (await this._withRetries(n => vi(n, e, t)), this.localCache[e] = t, this.notifyServiceWorker(e)))
        }
        async _get(e) {
            try {
                let t = await this._withRetries(t => yi(t, e));
                return this.localCache[e] = t, t
            } catch (t) {
                if (t instanceof Error && t.message === pi && this.localCache[e] != null) return this.localCache[e];
                throw t
            }
        }
        async _remove(e) {
            return this._withPendingWrite(async () => (await this._withRetries(t => bi(t, e)), delete this.localCache[e], this.notifyServiceWorker(e)))
        }
        async _poll() {
            if (this.isClosing) return [];
            try {
                let e = await this._withRetries(e => new mi(hi(e, !1).getAll()).toPromise());
                if (this.isClosing || !e || this.pendingWrites !== 0) return [];
                let t = [],
                    n = new Set;
                if (e.length !== 0)
                    for (let {
                            fbase_key: r,
                            value: i
                        }
                        of e) n.add(r), JSON.stringify(this.localCache[r]) !== JSON.stringify(i) && (this.notifyListeners(r, i), t.push(r));
                for (let e of Object.keys(this.localCache)) this.localCache[e] && !n.has(e) && (this.notifyListeners(e, null), t.push(e));
                return t
            } catch (e) {
                return this.isClosing || fn(`Firebase Auth cross-tab polling failed with error: ${e}`), []
            }
        }
        notifyListeners(e, t) {
            this.localCache[e] = t;
            let n = this.listeners[e];
            if (n)
                for (let e of Array.from(n)) e(t)
        }
        startPolling() {
            this.stopPolling(), this.pollTimer = setInterval(async () => this._poll(), li)
        }
        stopPolling() {
            this.pollTimer &&= (clearInterval(this.pollTimer), null)
        }
        _addListener(e, t) {
            Object.keys(this.listeners).length === 0 && (this.startPolling(), this.registerLifecycleListeners()), this.listeners[e] || (this.listeners[e] = new Set, e in this.localCache || this._get(e).catch(() => {})), this.listeners[e].add(t)
        }
        _removeListener(e, t) {
            this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.stopPolling(), this.unregisterLifecycleListeners())
        }
    };
    xi.type = `LOCAL`;
    var Si = xi,
        Ci = `@firebase/auth`,
        wi = `1.13.11`,
        Ti = class {
            constructor(e) {
                this.auth = e, this.internalListeners = new Map
            }
            getUid() {
                return this.assertAuthConfigured(), this.auth.currentUser?.uid || null
            }
            async getToken(e) {
                return this.assertAuthConfigured(), await this.auth._initializationPromise, this.auth.currentUser ? {
                    accessToken: await this.auth.currentUser.getIdToken(e)
                } : null
            }
            addAuthTokenListener(e) {
                if (this.assertAuthConfigured(), this.internalListeners.has(e)) return;
                let t = this.auth.onIdTokenChanged(t => {
                    e(t?.stsTokenManager.accessToken || null)
                });
                this.internalListeners.set(e, t), this.updateProactiveRefresh()
            }
            removeAuthTokenListener(e) {
                this.assertAuthConfigured();
                let t = this.internalListeners.get(e);
                t && (this.internalListeners.delete(e), t(), this.updateProactiveRefresh())
            }
            assertAuthConfigured() {
                E(this.auth._initializationPromise, `dependent-sdk-initialized-before-auth`)
            }
            updateProactiveRefresh() {
                this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh()
            }
        };

    function Ei(e) {
        switch (e) {
            case `Node`:
                return `node`;
            case `ReactNative`:
                return `rn`;
            case `Worker`:
                return `webworker`;
            case `Cordova`:
                return `cordova`;
            case `WebExtension`:
                return `web-extension`;
            default:
                return
        }
    }

    function Di(e) {
        Rt(new be(`auth`, (t, {
            options: n
        }) => {
            let r = t.getProvider(`app`).getImmediate(),
                i = t.getProvider(`heartbeat`),
                a = t.getProvider(`app-check-internal`),
                {
                    apiKey: o,
                    authDomain: s
                } = r.options;
            E(o && !o.includes(`:`), `invalid-api-key`, {
                appName: r.name
            });
            let c = new Sr(r, i, a, {
                apiKey: o,
                authDomain: s,
                clientPlatform: e,
                apiHost: `identitytoolkit.googleapis.com`,
                tokenApiHost: `securetoken.googleapis.com`,
                apiScheme: `https`,
                sdkClientVersion: _r(e)
            });
            return Er(c, n), c
        }, `PUBLIC`).setInstantiationMode(`EXPLICIT`).setInstanceCreatedCallback((e, t, n) => {
            e.getProvider(`auth-internal`).initialize()
        })), Rt(new be(`auth-internal`, e => (e => new Ti(e))(Cr(e.getProvider(`auth`).getImmediate())), `PRIVATE`).setInstantiationMode(`EXPLICIT`)), T(Ci, wi, Ei(e)), T(Ci, wi, `esm2020`)
    }

    function Oi(e = Ut()) {
        let t = zt(e, `auth`);
        if (t.isInitialized()) return t.getImmediate();
        let n = Tr(e, {
                persistence: [Si]
            }),
            r = p(`auth`);
        return r && Dr(n, `http://${r}`), n
    }
    Di(`WebExtension`);
    var ki = typeof globalThis < `u` ? globalThis : typeof window < `u` ? window : typeof global < `u` ? global : typeof self < `u` ? self : {},
        Ai = {},
        ji;
    (function() {
        var e;

        function t(e, t) {
            function n() {}
            n.prototype = t.prototype, e.F = t.prototype, e.prototype = new n, e.prototype.constructor = e, e.D = function(e, n, r) {
                for (var i = Array(arguments.length - 2), a = 2; a < arguments.length; a++) i[a - 2] = arguments[a];
                return t.prototype[n].apply(e, i)
            }
        }

        function n() {
            this.blockSize = -1
        }

        function r() {
            this.blockSize = -1, this.blockSize = 64, this.g = [, , , , ], this.C = Array(this.blockSize), this.o = this.h = 0, this.u()
        }
        t(r, n), r.prototype.u = function() {
            this.g[0] = 1732584193, this.g[1] = 4023233417, this.g[2] = 2562383102, this.g[3] = 271733878, this.o = this.h = 0
        };

        function i(e, t, n) {
            n ||= 0;
            let r = Array(16);
            if (typeof t == `string`)
                for (var i = 0; i < 16; ++i) r[i] = t.charCodeAt(n++) | t.charCodeAt(n++) << 8 | t.charCodeAt(n++) << 16 | t.charCodeAt(n++) << 24;
            else
                for (i = 0; i < 16; ++i) r[i] = t[n++] | t[n++] << 8 | t[n++] << 16 | t[n++] << 24;
            t = e.g[0], n = e.g[1], i = e.g[2];
            let a = e.g[3],
                o;
            o = t + (a ^ n & (i ^ a)) + r[0] + 3614090360 | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[1] + 3905402710 | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[2] + 606105819 | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[3] + 3250441966 | 0, n = i + (o << 22 | o >>> 10), o = t + (a ^ n & (i ^ a)) + r[4] + 4118548399 | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[5] + 1200080426 | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[6] + 2821735955 | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[7] + 4249261313 | 0, n = i + (o << 22 | o >>> 10), o = t + (a ^ n & (i ^ a)) + r[8] + 1770035416 | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[9] + 2336552879 | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[10] + 4294925233 | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[11] + 2304563134 | 0, n = i + (o << 22 | o >>> 10), o = t + (a ^ n & (i ^ a)) + r[12] + 1804603682 | 0, t = n + (o << 7 | o >>> 25), o = a + (i ^ t & (n ^ i)) + r[13] + 4254626195 | 0, a = t + (o << 12 | o >>> 20), o = i + (n ^ a & (t ^ n)) + r[14] + 2792965006 | 0, i = a + (o << 17 | o >>> 15), o = n + (t ^ i & (a ^ t)) + r[15] + 1236535329 | 0, n = i + (o << 22 | o >>> 10), o = t + (i ^ a & (n ^ i)) + r[1] + 4129170786 | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[6] + 3225465664 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[11] + 643717713 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[0] + 3921069994 | 0, n = i + (o << 20 | o >>> 12), o = t + (i ^ a & (n ^ i)) + r[5] + 3593408605 | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[10] + 38016083 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[15] + 3634488961 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[4] + 3889429448 | 0, n = i + (o << 20 | o >>> 12), o = t + (i ^ a & (n ^ i)) + r[9] + 568446438 | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[14] + 3275163606 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[3] + 4107603335 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[8] + 1163531501 | 0, n = i + (o << 20 | o >>> 12), o = t + (i ^ a & (n ^ i)) + r[13] + 2850285829 | 0, t = n + (o << 5 | o >>> 27), o = a + (n ^ i & (t ^ n)) + r[2] + 4243563512 | 0, a = t + (o << 9 | o >>> 23), o = i + (t ^ n & (a ^ t)) + r[7] + 1735328473 | 0, i = a + (o << 14 | o >>> 18), o = n + (a ^ t & (i ^ a)) + r[12] + 2368359562 | 0, n = i + (o << 20 | o >>> 12), o = t + (n ^ i ^ a) + r[5] + 4294588738 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[8] + 2272392833 | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[11] + 1839030562 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[14] + 4259657740 | 0, n = i + (o << 23 | o >>> 9), o = t + (n ^ i ^ a) + r[1] + 2763975236 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[4] + 1272893353 | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[7] + 4139469664 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[10] + 3200236656 | 0, n = i + (o << 23 | o >>> 9), o = t + (n ^ i ^ a) + r[13] + 681279174 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[0] + 3936430074 | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[3] + 3572445317 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[6] + 76029189 | 0, n = i + (o << 23 | o >>> 9), o = t + (n ^ i ^ a) + r[9] + 3654602809 | 0, t = n + (o << 4 | o >>> 28), o = a + (t ^ n ^ i) + r[12] + 3873151461 | 0, a = t + (o << 11 | o >>> 21), o = i + (a ^ t ^ n) + r[15] + 530742520 | 0, i = a + (o << 16 | o >>> 16), o = n + (i ^ a ^ t) + r[2] + 3299628645 | 0, n = i + (o << 23 | o >>> 9), o = t + (i ^ (n | ~a)) + r[0] + 4096336452 | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[7] + 1126891415 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[14] + 2878612391 | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[5] + 4237533241 | 0, n = i + (o << 21 | o >>> 11), o = t + (i ^ (n | ~a)) + r[12] + 1700485571 | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[3] + 2399980690 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[10] + 4293915773 | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[1] + 2240044497 | 0, n = i + (o << 21 | o >>> 11), o = t + (i ^ (n | ~a)) + r[8] + 1873313359 | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[15] + 4264355552 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[6] + 2734768916 | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[13] + 1309151649 | 0, n = i + (o << 21 | o >>> 11), o = t + (i ^ (n | ~a)) + r[4] + 4149444226 | 0, t = n + (o << 6 | o >>> 26), o = a + (n ^ (t | ~i)) + r[11] + 3174756917 | 0, a = t + (o << 10 | o >>> 22), o = i + (t ^ (a | ~n)) + r[2] + 718787259 | 0, i = a + (o << 15 | o >>> 17), o = n + (a ^ (i | ~t)) + r[9] + 3951481745 | 0, e.g[0] = e.g[0] + t | 0, e.g[1] = e.g[1] + (i + (o << 21 | o >>> 11)) | 0, e.g[2] = e.g[2] + i | 0, e.g[3] = e.g[3] + a | 0
        }
        r.prototype.v = function(e, t) {
            t === void 0 && (t = e.length);
            let n = t - this.blockSize,
                r = this.C,
                a = this.h,
                o = 0;
            for (; o < t;) {
                if (a == 0)
                    for (; o <= n;) i(this, e, o), o += this.blockSize;
                if (typeof e == `string`) {
                    for (; o < t;)
                        if (r[a++] = e.charCodeAt(o++), a == this.blockSize) {
                            i(this, r), a = 0;
                            break
                        }
                } else
                    for (; o < t;)
                        if (r[a++] = e[o++], a == this.blockSize) {
                            i(this, r), a = 0;
                            break
                        }
            }
            this.h = a, this.o += t
        }, r.prototype.A = function() {
            var e = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h);
            e[0] = 128;
            for (var t = 1; t < e.length - 8; ++t) e[t] = 0;
            t = this.o * 8;
            for (var n = e.length - 8; n < e.length; ++n) e[n] = t & 255, t /= 256;
            for (this.v(e), e = Array(16), t = 0, n = 0; n < 4; ++n)
                for (let r = 0; r < 32; r += 8) e[t++] = this.g[n] >>> r & 255;
            return e
        };

        function a(e, t) {
            var n = s;
            return Object.prototype.hasOwnProperty.call(n, e) ? n[e] : n[e] = t(e)
        }

        function o(e, t) {
            this.h = t;
            let n = [],
                r = !0;
            for (let i = e.length - 1; i >= 0; i--) {
                let a = e[i] | 0;
                r && a == t || (n[i] = a, r = !1)
            }
            this.g = n
        }
        var s = {};

        function c(e) {
            return -128 <= e && e < 128 ? a(e, function(e) {
                return new o([e | 0], e < 0 ? -1 : 0)
            }) : new o([e | 0], e < 0 ? -1 : 0)
        }

        function l(e) {
            if (isNaN(e) || !isFinite(e)) return d;
            if (e < 0) return h(l(-e));
            let t = [],
                n = 1;
            for (let r = 0; e >= n; r++) t[r] = e / n | 0, n *= 4294967296;
            return new o(t, 0)
        }

        function u(e, t) {
            if (e.length == 0) throw Error(`number format error: empty string`);
            if (t ||= 10, t < 2 || 36 < t) throw Error(`radix out of range: ` + t);
            if (e.charAt(0) == `-`) return h(u(e.substring(1), t));
            if (e.indexOf(`-`) >= 0) throw Error(`number format error: interior "-" character`);
            let n = l(t ** 8),
                r = d;
            for (let a = 0; a < e.length; a += 8) {
                var i = Math.min(8, e.length - a);
                let o = parseInt(e.substring(a, a + i), t);
                i < 8 ? (i = l(t ** +i), r = r.j(i).add(l(o))) : (r = r.j(n), r = r.add(l(o)))
            }
            return r
        }
        var d = c(0),
            f = c(1),
            ee = c(16777216);
        e = o.prototype, e.m = function() {
            if (m(this)) return -h(this).m();
            let e = 0,
                t = 1;
            for (let n = 0; n < this.g.length; n++) {
                let r = this.i(n);
                e += (r >= 0 ? r : 4294967296 + r) * t, t *= 4294967296
            }
            return e
        }, e.toString = function(e) {
            if (e ||= 10, e < 2 || 36 < e) throw Error(`radix out of range: ` + e);
            if (p(this)) return `0`;
            if (m(this)) return `-` + h(this).toString(e);
            let t = l(e ** 6);
            var n = this;
            let r = ``;
            for (;;) {
                let i = ne(n, t).g;
                n = g(n, i.j(t));
                let a = ((n.g.length > 0 ? n.g[0] : n.h) >>> 0).toString(e);
                if (n = i, p(n)) return a + r;
                for (; a.length < 6;) a = `0` + a;
                r = a + r
            }
        }, e.i = function(e) {
            return e < 0 ? 0 : e < this.g.length ? this.g[e] : this.h
        };

        function p(e) {
            if (e.h != 0) return !1;
            for (let t = 0; t < e.g.length; t++)
                if (e.g[t] != 0) return !1;
            return !0
        }

        function m(e) {
            return e.h == -1
        }
        e.l = function(e) {
            return e = g(this, e), m(e) ? -1 : +!p(e)
        };

        function h(e) {
            let t = e.g.length,
                n = [];
            for (let r = 0; r < t; r++) n[r] = ~e.g[r];
            return new o(n, ~e.h).add(f)
        }
        e.abs = function() {
            return m(this) ? h(this) : this
        }, e.add = function(e) {
            let t = Math.max(this.g.length, e.g.length),
                n = [],
                r = 0;
            for (let i = 0; i <= t; i++) {
                let t = r + (this.i(i) & 65535) + (e.i(i) & 65535),
                    a = (t >>> 16) + (this.i(i) >>> 16) + (e.i(i) >>> 16);
                r = a >>> 16, t &= 65535, a &= 65535, n[i] = a << 16 | t
            }
            return new o(n, n[n.length - 1] & -2147483648 ? -1 : 0)
        };

        function g(e, t) {
            return e.add(h(t))
        }
        e.j = function(e) {
            if (p(this) || p(e)) return d;
            if (m(this)) return m(e) ? h(this).j(h(e)) : h(h(this).j(e));
            if (m(e)) return h(this.j(h(e)));
            if (this.l(ee) < 0 && e.l(ee) < 0) return l(this.m() * e.m());
            let t = this.g.length + e.g.length,
                n = [];
            for (var r = 0; r < 2 * t; r++) n[r] = 0;
            for (r = 0; r < this.g.length; r++)
                for (let t = 0; t < e.g.length; t++) {
                    let i = this.i(r) >>> 16,
                        a = this.i(r) & 65535,
                        o = e.i(t) >>> 16,
                        s = e.i(t) & 65535;
                    n[2 * r + 2 * t] += a * s, te(n, 2 * r + 2 * t), n[2 * r + 2 * t + 1] += i * s, te(n, 2 * r + 2 * t + 1), n[2 * r + 2 * t + 1] += a * o, te(n, 2 * r + 2 * t + 1), n[2 * r + 2 * t + 2] += i * o, te(n, 2 * r + 2 * t + 2)
                }
            for (e = 0; e < t; e++) n[e] = n[2 * e + 1] << 16 | n[2 * e];
            for (e = t; e < 2 * t; e++) n[e] = 0;
            return new o(n, 0)
        };

        function te(e, t) {
            for (;
                (e[t] & 65535) != e[t];) e[t + 1] += e[t] >>> 16, e[t] &= 65535, t++
        }

        function _(e, t) {
            this.g = e, this.h = t
        }

        function ne(e, t) {
            if (p(t)) throw Error(`division by zero`);
            if (p(e)) return new _(d, d);
            if (m(e)) return t = ne(h(e), t), new _(h(t.g), h(t.h));
            if (m(t)) return t = ne(e, h(t)), new _(h(t.g), t.h);
            if (e.g.length > 30) {
                if (m(e) || m(t)) throw Error(`slowDivide_ only works with positive integers.`);
                for (var n = f, r = t; r.l(e) <= 0;) n = re(n), r = re(r);
                var i = ie(n, 1),
                    a = ie(r, 1);
                for (r = ie(r, 2), n = ie(n, 2); !p(r);) {
                    var o = a.add(r);
                    o.l(e) <= 0 && (i = i.add(n), a = o), r = ie(r, 1), n = ie(n, 1)
                }
                return t = g(e, i.j(t)), new _(i, t)
            }
            for (i = d; e.l(t) >= 0;) {
                for (n = Math.max(1, Math.floor(e.m() / t.m())), r = Math.ceil(Math.log(n) / Math.LN2), r = r <= 48 ? 1 : 2 ** (r - 48), a = l(n), o = a.j(t); m(o) || o.l(e) > 0;) n -= r, a = l(n), o = a.j(t);
                p(a) && (a = f), i = i.add(a), e = g(e, o)
            }
            return new _(i, e)
        }
        e.B = function(e) {
            return ne(this, e).h
        }, e.and = function(e) {
            let t = Math.max(this.g.length, e.g.length),
                n = [];
            for (let r = 0; r < t; r++) n[r] = this.i(r) & e.i(r);
            return new o(n, this.h & e.h)
        }, e.or = function(e) {
            let t = Math.max(this.g.length, e.g.length),
                n = [];
            for (let r = 0; r < t; r++) n[r] = this.i(r) | e.i(r);
            return new o(n, this.h | e.h)
        }, e.xor = function(e) {
            let t = Math.max(this.g.length, e.g.length),
                n = [];
            for (let r = 0; r < t; r++) n[r] = this.i(r) ^ e.i(r);
            return new o(n, this.h ^ e.h)
        };

        function re(e) {
            let t = e.g.length + 1,
                n = [];
            for (let r = 0; r < t; r++) n[r] = e.i(r) << 1 | e.i(r - 1) >>> 31;
            return new o(n, e.h)
        }

        function ie(e, t) {
            let n = t >> 5;
            t %= 32;
            let r = e.g.length - n,
                i = [];
            for (let a = 0; a < r; a++) i[a] = t > 0 ? e.i(a + n) >>> t | e.i(a + n + 1) << 32 - t : e.i(a + n);
            return new o(i, e.h)
        }
        r.prototype.digest = r.prototype.A, r.prototype.reset = r.prototype.u, r.prototype.update = r.prototype.v, o.prototype.add = o.prototype.add, o.prototype.multiply = o.prototype.j, o.prototype.modulo = o.prototype.B, o.prototype.compare = o.prototype.l, o.prototype.toNumber = o.prototype.m, o.prototype.toString = o.prototype.toString, o.prototype.getBits = o.prototype.i, o.fromNumber = l, o.fromString = u, ji = Ai.Integer = o
    }).apply(ki === void 0 ? typeof self < `u` ? self : typeof window < `u` ? window : {} : ki);

    function O(e, t, n, r) {
        if (n === `a` && !r) throw TypeError(`Private accessor was defined without a getter`);
        if (typeof t == `function` ? e !== t || !r : !t.has(e)) throw TypeError(`Cannot read private member from an object whose class did not declare it`);
        return n === `m` ? r : n === `a` ? r.call(e) : r ? r.value : t.get(e)
    }
    var k = class {
        constructor(e) {
            this.uid = e
        }
        isAuthenticated() {
            return this.uid != null
        }
        toKey() {
            return this.isAuthenticated() ? `uid:` + this.uid : `anonymous-user`
        }
        isEqual(e) {
            return e.uid === this.uid
        }
    };
    k.UNAUTHENTICATED = new k(null), k.GOOGLE_CREDENTIALS = new k(`google-credentials-uid`), k.FIRST_PARTY = new k(`first-party-uid`), k.MOCK_USER = new k(`mock-user`);
    var Mi = `13.3.0`;

    function Ni(e) {
        Mi = e
    }
    var Pi = new je(`@firebase/firestore`);

    function Fi(e, ...t) {
        if (Pi.logLevel <= b.DEBUG) {
            let n = t.map(Ri);
            Pi.debug(`Firestore (${Mi}): ${e}`, ...n)
        }
    }

    function Ii(e, ...t) {
        if (Pi.logLevel <= b.ERROR) {
            let n = t.map(Ri);
            Pi.error(`Firestore (${Mi}): ${e}`, ...n)
        }
    }

    function Li(e, ...t) {
        if (Pi.logLevel <= b.WARN) {
            let n = t.map(Ri);
            Pi.warn(`Firestore (${Mi}): ${e}`, ...n)
        }
    }

    function Ri(e) {
        if (typeof e == `string`) return e;
        try {
            return function(e) {
                return JSON.stringify(e)
            }(e)
        } catch {
            return e
        }
    }

    function A(e, t, n) {
        let r = `Unexpected state`;
        typeof t == `string` ? r = t : n = t, zi(e, r, n)
    }

    function zi(e, t, n) {
        let r = `FIRESTORE (${Mi}) INTERNAL ASSERTION FAILED: ${t} (ID: ${e.toString(16)})`;
        if (n !== void 0) try {
            r += ` CONTEXT: ` + JSON.stringify(n)
        } catch {
            r += ` CONTEXT: ` + n
        }
        throw Ii(r), Error(r)
    }

    function j(e, t, n, r) {
        let i = `Unexpected state`;
        typeof n == `string` ? i = n : r = n, e || zi(t, i, r)
    }

    function Bi(e, t) {
        return e
    }
    var M = {
            OK: `ok`,
            CANCELLED: `cancelled`,
            UNKNOWN: `unknown`,
            INVALID_ARGUMENT: `invalid-argument`,
            DEADLINE_EXCEEDED: `deadline-exceeded`,
            NOT_FOUND: `not-found`,
            ALREADY_EXISTS: `already-exists`,
            PERMISSION_DENIED: `permission-denied`,
            UNAUTHENTICATED: `unauthenticated`,
            RESOURCE_EXHAUSTED: `resource-exhausted`,
            FAILED_PRECONDITION: `failed-precondition`,
            ABORTED: `aborted`,
            OUT_OF_RANGE: `out-of-range`,
            UNIMPLEMENTED: `unimplemented`,
            INTERNAL: `internal`,
            UNAVAILABLE: `unavailable`,
            DATA_LOSS: `data-loss`
        },
        N = class extends v {
            constructor(e, t) {
                super(e, t), this.code = e, this.message = t, this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`
            }
        },
        Vi = class {
            constructor(e, t) {
                this.user = t, this.type = `OAuth`, this.headers = new Map, this.headers.set(`Authorization`, `Bearer ${e}`)
            }
        },
        Hi = class {
            getToken() {
                return Promise.resolve(null)
            }
            invalidateToken() {}
            start(e, t) {
                e.enqueueRetryable((() => t(k.UNAUTHENTICATED)))
            }
            shutdown() {}
        },
        Ui = class {
            constructor(e) {
                this.token = e, this.changeListener = null
            }
            getToken() {
                return Promise.resolve(this.token)
            }
            invalidateToken() {}
            start(e, t) {
                this.changeListener = t, e.enqueueRetryable((() => t(this.token.user)))
            }
            shutdown() {
                this.changeListener = null
            }
        },
        Wi = class {
            constructor(e) {
                this.auth = null, e.onInit((e => {
                    this.auth = e
                }))
            }
            getToken() {
                return this.auth ? this.auth.getToken().then((e => e ? (j(typeof e.accessToken == `string`, 42297, {
                    Z: e
                }), new Vi(e.accessToken, new k(this.auth.getUid()))) : null)) : Promise.resolve(null)
            }
            invalidateToken() {}
            start(e, t) {}
            shutdown() {}
        },
        Gi = class {
            constructor(e, t, n) {
                this.ee = e, this.te = t, this.re = n, this.type = `FirstParty`, this.user = k.FIRST_PARTY, this.ne = new Map
            }
            ie() {
                return this.re ? this.re() : null
            }
            get headers() {
                this.ne.set(`X-Goog-AuthUser`, this.ee);
                let e = this.ie();
                return e && this.ne.set(`Authorization`, e), this.te && this.ne.set(`X-Goog-Iam-Authorization-Token`, this.te), this.ne
            }
        },
        Ki = class {
            constructor(e, t, n) {
                this.ee = e, this.te = t, this.re = n
            }
            getToken() {
                return Promise.resolve(new Gi(this.ee, this.te, this.re))
            }
            start(e, t) {
                e.enqueueRetryable((() => t(k.FIRST_PARTY)))
            }
            shutdown() {}
            invalidateToken() {}
        },
        qi = class {
            constructor(e) {
                this.value = e, this.type = `AppCheck`, this.headers = new Map, e && e.length > 0 && this.headers.set(`x-firebase-appcheck`, this.value)
            }
        },
        Ji = class {
            constructor(e, t) {
                this.se = t, this.appCheck = null, this.oe = null, C(e) && e.settings.appCheckToken && (this.oe = e.settings.appCheckToken), t.onInit((e => {
                    this.appCheck = e
                }))
            }
            getToken() {
                return this.oe ? Promise.resolve(new qi(this.oe)) : this.appCheck ? this.appCheck.getToken().then((e => e ? (j(typeof e.token == `string`, 3470, {
                    tokenResult: e
                }), new qi(e.token)) : null)) : Promise.resolve(null)
            }
            invalidateToken() {}
            start(e, t) {}
            shutdown() {}
        },
        Yi = class {
            constructor(e, t, n, r, i, a, o, s, c, l, u, d, f) {
                this.databaseId = e, this.appId = t, this.persistenceKey = n, this.host = r, this.ssl = i, this.forceLongPolling = a, this.autoDetectLongPolling = o, this.longPollingOptions = s, this.useFetchStreams = c, this.isUsingEmulator = l, this.apiKey = u, this._customHeaders = d, this.grpcFlowControlWindow = f
            }
        },
        Xi = `(default)`,
        Zi = class e {
            constructor(e, t) {
                this.projectId = e, this.database = t || Xi
            }
            static empty() {
                return new e(``, ``)
            }
            get isDefaultDatabase() {
                return this.database === Xi
            }
            isEqual(t) {
                return t instanceof e && t.projectId === this.projectId && t.database === this.database
            }
        };

    function Qi(e, t) {
        if (!Object.prototype.hasOwnProperty.apply(e.options, [`projectId`])) throw new N(M.INVALID_ARGUMENT, `"projectId" not provided in firebase.initializeApp.`);
        return new Zi(e.options.projectId, t)
    }

    function $i(e) {
        let t = typeof self < `u` && (self.crypto || self.msCrypto),
            n = new Uint8Array(e);
        if (t && typeof t.getRandomValues == `function`) t.getRandomValues(n);
        else
            for (let t = 0; t < e; t++) n[t] = Math.floor(256 * Math.random());
        return n
    }
    var ea = class {
        static newId() {
            let e = ``;
            for (; e.length < 20;) {
                let t = $i(40);
                for (let n = 0; n < t.length; ++n) e.length < 20 && t[n] < 248 && (e += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(t[n] % 62))
            }
            return e
        }
    };

    function P(e, t) {
        return e < t ? -1 : +(e > t)
    }

    function ta(e, t) {
        let n = Math.min(e.length, t.length);
        for (let r = 0; r < n; r++) {
            let n = e.charAt(r),
                i = t.charAt(r);
            if (n !== i) return ia(n) === ia(i) ? P(n, i) : ia(n) ? 1 : -1
        }
        return P(e.length, t.length)
    }
    var na = 55296,
        ra = 57343;

    function ia(e) {
        let t = e.charCodeAt(0);
        return t >= na && t <= ra
    }

    function aa(e, t, n) {
        return e.length === t.length && e.every(((e, r) => n(e, t[r])))
    }
    var oa = `__name__`,
        sa = class e {
            constructor(e, t, n) {
                t === void 0 ? t = 0 : t > e.length && A(637, {
                    offset: t,
                    range: e.length
                }), n === void 0 ? n = e.length - t : n > e.length - t && A(1746, {
                    length: n,
                    range: e.length - t
                }), this.segments = e, this.offset = t, this.len = n
            }
            get length() {
                return this.len
            }
            isEqual(t) {
                return e.comparator(this, t) === 0
            }
            child(t) {
                let n = this.segments.slice(this.offset, this.limit());
                return t instanceof e ? t.forEach((e => {
                    n.push(e)
                })) : n.push(t), this.construct(n)
            }
            limit() {
                return this.offset + this.length
            }
            popFirst(e) {
                return e = e === void 0 ? 1 : e, this.construct(this.segments, this.offset + e, this.length - e)
            }
            popLast() {
                return this.construct(this.segments, this.offset, this.length - 1)
            }
            firstSegment() {
                return this.segments[this.offset]
            }
            lastSegment() {
                return this.get(this.length - 1)
            }
            get(e) {
                return this.segments[this.offset + e]
            }
            isEmpty() {
                return this.length === 0
            }
            isPrefixOf(e) {
                if (e.length < this.length) return !1;
                for (let t = 0; t < this.length; t++)
                    if (this.get(t) !== e.get(t)) return !1;
                return !0
            }
            isImmediateParentOf(e) {
                if (this.length + 1 !== e.length) return !1;
                for (let t = 0; t < this.length; t++)
                    if (this.get(t) !== e.get(t)) return !1;
                return !0
            }
            forEach(e) {
                for (let t = this.offset, n = this.limit(); t < n; t++) e(this.segments[t])
            }
            toArray() {
                return this.segments.slice(this.offset, this.limit())
            }
            static comparator(t, n) {
                let r = Math.min(t.length, n.length);
                for (let i = 0; i < r; i++) {
                    let r = e.compareSegments(t.get(i), n.get(i));
                    if (r !== 0) return r
                }
                return P(t.length, n.length)
            }
            static compareSegments(t, n) {
                let r = e.isNumericId(t),
                    i = e.isNumericId(n);
                return r && !i ? -1 : !r && i ? 1 : r && i ? e.extractNumericId(t).compare(e.extractNumericId(n)) : ta(t, n)
            }
            static isNumericId(e) {
                return e.startsWith(`__id`) && e.endsWith(`__`)
            }
            static extractNumericId(e) {
                return ji.fromString(e.substring(4, e.length - 2))
            }
        },
        F = class e extends sa {
            construct(t, n, r) {
                return new e(t, n, r)
            }
            canonicalString() {
                return this.toArray().join(`/`)
            }
            toString() {
                return this.canonicalString()
            }
            toStringWithLeadingSlash() {
                return `/${this.canonicalString()}`
            }
            toUriEncodedString() {
                return this.toArray().map(encodeURIComponent).join(`/`)
            }
            static fromString(...t) {
                let n = [];
                for (let e of t) {
                    if (e.indexOf(`//`) >= 0) throw new N(M.INVALID_ARGUMENT, `Invalid segment (${e}). Paths must not contain // in them.`);
                    n.push(...e.split(`/`).filter((e => e.length > 0)))
                }
                return new e(n)
            }
            static emptyPath() {
                return new e([])
            }
        },
        ca = /^[_a-zA-Z][_a-zA-Z0-9]*$/,
        I = class e extends sa {
            construct(t, n, r) {
                return new e(t, n, r)
            }
            static isValidIdentifier(e) {
                return ca.test(e)
            }
            canonicalString() {
                return this.toArray().map((t => (t = t.replace(/\\/g, `\\\\`).replace(/`/g, "\\`"), e.isValidIdentifier(t) || (t = "`" + t + "`"), t))).join(`.`)
            }
            toString() {
                return this.canonicalString()
            }
            isKeyField() {
                return this.length === 1 && this.get(0) === `__name__`
            }
            static keyField() {
                return new e([oa])
            }
            static fromServerFormat(t) {
                let n = [],
                    r = ``,
                    i = 0,
                    a = () => {
                        if (r.length === 0) throw new N(M.INVALID_ARGUMENT, `Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
                        n.push(r), r = ``
                    },
                    o = !1;
                for (; i < t.length;) {
                    let e = t[i];
                    if (e === `\\`) {
                        if (i + 1 === t.length) throw new N(M.INVALID_ARGUMENT, `Path has trailing escape character: ` + t);
                        let e = t[i + 1];
                        if (e !== `\\` && e !== `.` && e !== "`") throw new N(M.INVALID_ARGUMENT, `Path has invalid escape sequence: ` + t);
                        r += e, i += 2
                    } else e === "`" ? (o = !o, i++) : e !== `.` || o ? (r += e, i++) : (a(), i++)
                }
                if (a(), o) throw new N(M.INVALID_ARGUMENT, "Unterminated ` in path: " + t);
                return new e(n)
            }
            static emptyPath() {
                return new e([])
            }
        },
        L = class e {
            constructor(e) {
                this.path = e
            }
            static fromPath(t) {
                return new e(F.fromString(t))
            }
            static fromName(t) {
                return new e(F.fromString(t).popFirst(5))
            }
            static empty() {
                return new e(F.emptyPath())
            }
            get collectionGroup() {
                return this.path.popLast().lastSegment()
            }
            hasCollectionId(e) {
                return this.path.length >= 2 && this.path.get(this.path.length - 2) === e
            }
            getCollectionGroup() {
                return this.path.get(this.path.length - 2)
            }
            getCollectionPath() {
                return this.path.popLast()
            }
            isEqual(e) {
                return e !== null && F.comparator(this.path, e.path) === 0
            }
            toString() {
                return this.path.toString()
            }
            static comparator(e, t) {
                return F.comparator(e.path, t.path)
            }
            static isDocumentKey(e) {
                return e.length % 2 == 0
            }
            static fromSegments(t) {
                return new e(new F(t.slice()))
            }
        };

    function la(e, t, n) {
        if (!n) throw new N(M.INVALID_ARGUMENT, `Function ${e}() cannot be called with an empty ${t}.`)
    }

    function ua(e) {
        if (!L.isDocumentKey(e)) throw new N(M.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${e} has ${e.length}.`)
    }

    function da(e) {
        if (L.isDocumentKey(e)) throw new N(M.INVALID_ARGUMENT, `Invalid collection reference. Collection references must have an odd number of segments, but ${e} has ${e.length}.`)
    }

    function fa(e) {
        return typeof e == `object` && !!e && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null)
    }

    function pa(e) {
        if (e === void 0) return `undefined`;
        if (e === null) return `null`;
        if (typeof e == `string`) return e.length > 20 && (e = `${e.substring(0,20)}...`), JSON.stringify(e);
        if (typeof e == `number` || typeof e == `boolean`) return `` + e;
        if (typeof e == `object`) {
            if (e instanceof Array) return `an array`;
            {
                let t = function(e) {
                    return e.constructor ? e.constructor.name : null
                }(e);
                return t ? `a custom ${t} object` : `an object`
            }
        }
        return typeof e == `function` ? `a function` : A(12329, {
            type: typeof e
        })
    }

    function ma(e, t) {
        if (`_delegate` in e && (e = e._delegate), !(e instanceof t)) {
            if (t.name === e.constructor.name) throw new N(M.INVALID_ARGUMENT, `Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?`);
            {
                let n = pa(e);
                throw new N(M.INVALID_ARGUMENT, `Expected type '${t.name}', but it was: ${n}`)
            }
        }
        return e
    }

    function ha(e) {
        let t = {};
        return e.timeoutSeconds !== void 0 && (t.timeoutSeconds = e.timeoutSeconds), t
    }
    var ga = null;

    function _a() {
        return ga === null ? ga = function() {
            return 268435456 + Math.round(2147483648 * Math.random())
        }() : ga++, `0x` + ga.toString(16)
    }

    function va(e) {
        return e == null
    }

    function ya(e) {
        return e === 0 && 1 / e == -1 / 0
    }
    var ba = `RestConnection`,
        xa = {
            BatchGetDocuments: `batchGet`,
            Commit: `commit`,
            RunQuery: `runQuery`,
            RunAggregationQuery: `runAggregationQuery`,
            ExecutePipeline: `executePipeline`
        },
        Sa = class {
            get ae() {
                return !1
            }
            constructor(e) {
                this.databaseInfo = e, this.databaseId = e.databaseId;
                let t = e.ssl ? `https` : `http`,
                    n = encodeURIComponent(this.databaseId.projectId),
                    r = encodeURIComponent(this.databaseId.database);
                this.ue = t + `://` + e.host, this._e = `projects/${n}/databases/${r}`, this.ce = this.databaseId.database === Xi ? `project_id=${n}` : `project_id=${n}&database_id=${r}`
            }
            le(e, t, n, r, i) {
                let a = _a(),
                    o = this.fe(e, t.toUriEncodedString());
                Fi(ba, `Sending RPC '${e}' ${a}:`, o, n);
                let s = {
                    "google-cloud-resource-prefix": this._e,
                    "x-goog-request-params": this.ce
                };
                this.he(s, r, i);
                let {
                    host: c
                } = new URL(o), l = ve(c);
                return this.de(e, o, s, n, l).then((t => (Fi(ba, `Received RPC '${e}' ${a}: `, t), t)), (t => {
                    throw Li(ba, `RPC '${e}' ${a} failed with error: `, t, `url: `, o, `request:`, n), t
                }))
            }
            me(e, t, n, r, i, a) {
                return this.le(e, t, n, r, i)
            }
            he(e, t, n) {
                if (e[`X-Goog-Api-Client`] = function() {
                        return `gl-js/ fire/` + Mi
                    }(), e[`Content-Type`] = `text/plain`, this.databaseInfo.appId && (e[`X-Firebase-GMPID`] = this.databaseInfo.appId), t && t.headers.forEach(((t, n) => e[n] = t)), n && n.headers.forEach(((t, n) => e[n] = t)), this.databaseInfo._customHeaders)
                    for (let t of Object.keys(this.databaseInfo._customHeaders)) e[t] = this.databaseInfo._customHeaders[t]
            }
            fe(e, t) {
                let n = xa[e],
                    r = `${this.ue}/v1/${t}:${n}`;
                return this.databaseInfo.apiKey && (r = `${r}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`), r
            }
            terminate() {}
        },
        Ca, R, z, wa, Ta, Ea, Da, Oa;

    function ka(e) {
        if (e === void 0) return Ii(`RPC_ERROR`, `HTTP error has no status`), M.UNKNOWN;
        switch (e) {
            case 200:
                return M.OK;
            case 400:
                return M.FAILED_PRECONDITION;
            case 401:
                return M.UNAUTHENTICATED;
            case 403:
                return M.PERMISSION_DENIED;
            case 404:
                return M.NOT_FOUND;
            case 409:
                return M.ABORTED;
            case 416:
                return M.OUT_OF_RANGE;
            case 429:
                return M.RESOURCE_EXHAUSTED;
            case 499:
                return M.CANCELLED;
            case 500:
                return M.UNKNOWN;
            case 501:
                return M.UNIMPLEMENTED;
            case 503:
                return M.UNAVAILABLE;
            case 504:
                return M.DEADLINE_EXCEEDED;
            default:
                return e >= 200 && e < 300 ? M.OK : e >= 400 && e < 500 ? M.FAILED_PRECONDITION : e >= 500 && e < 600 ? M.INTERNAL : M.UNKNOWN
        }
    }(R = Ca ||= {})[R.OK = 0] = `OK`, R[R.CANCELLED = 1] = `CANCELLED`, R[R.UNKNOWN = 2] = `UNKNOWN`, R[R.INVALID_ARGUMENT = 3] = `INVALID_ARGUMENT`, R[R.DEADLINE_EXCEEDED = 4] = `DEADLINE_EXCEEDED`, R[R.NOT_FOUND = 5] = `NOT_FOUND`, R[R.ALREADY_EXISTS = 6] = `ALREADY_EXISTS`, R[R.PERMISSION_DENIED = 7] = `PERMISSION_DENIED`, R[R.UNAUTHENTICATED = 16] = `UNAUTHENTICATED`, R[R.RESOURCE_EXHAUSTED = 8] = `RESOURCE_EXHAUSTED`, R[R.FAILED_PRECONDITION = 9] = `FAILED_PRECONDITION`, R[R.ABORTED = 10] = `ABORTED`, R[R.OUT_OF_RANGE = 11] = `OUT_OF_RANGE`, R[R.UNIMPLEMENTED = 12] = `UNIMPLEMENTED`, R[R.INTERNAL = 13] = `INTERNAL`, R[R.UNAVAILABLE = 14] = `UNAVAILABLE`, R[R.DATA_LOSS = 15] = `DATA_LOSS`;
    var Aa = class extends Sa {
            Ee(e, t) {
                throw Error(`Not supported by FetchConnection`)
            }
            async de(e, t, n, r, i) {
                let a = JSON.stringify(r),
                    o;
                try {
                    let e = {
                        method: `POST`,
                        headers: n,
                        body: a
                    };
                    i && (e.credentials = `include`), o = await fetch(t, e)
                } catch (e) {
                    let t = e,
                        n = t?.message,
                        r = t?.cause ? String(t.cause) : void 0,
                        i = (n && r ? `${n} (${r})` : n ?? r) ?? t?.statusText ?? String(e);
                    throw new N(ka(t?.status), `Request failed with error: ${i}`)
                }
                if (!o.ok) {
                    let e = await o.json();
                    Array.isArray(e) && (e = e[0]);
                    let t = e?.error?.message;
                    throw new N(ka(o.status), `Request failed with error: ${t??o.statusText}`)
                }
                return o.json()
            }
        },
        ja = class extends Error {
            constructor() {
                super(...arguments), this.name = `Base64DecodeError`
            }
        },
        B = class e {
            constructor(e) {
                this.binaryString = e
            }
            static fromBase64String(t) {
                let n = function(e) {
                    try {
                        return atob(e)
                    } catch (e) {
                        throw typeof DOMException < `u` && e instanceof DOMException ? new ja(`Invalid base64 string: ` + e) : e
                    }
                }(t);
                return new e(n)
            }
            static fromUint8Array(t) {
                let n = function(e) {
                    let t = ``;
                    for (let n = 0; n < e.length; ++n) t += String.fromCharCode(e[n]);
                    return t
                }(t);
                return new e(n)
            } [Symbol.iterator]() {
                let e = 0;
                return {
                    next: () => e < this.binaryString.length ? {
                        value: this.binaryString.charCodeAt(e++),
                        done: !1
                    } : {
                        value: void 0,
                        done: !0
                    }
                }
            }
            toBase64() {
                return function(e) {
                    return btoa(e)
                }(this.binaryString)
            }
            toUint8Array() {
                return function(e) {
                    let t = new Uint8Array(e.length);
                    for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
                    return t
                }(this.binaryString)
            }
            approximateByteSize() {
                return 2 * this.binaryString.length
            }
            compareTo(e) {
                return P(this.binaryString, e.binaryString)
            }
            isEqual(e) {
                return this.binaryString === e.binaryString
            }
        };

    function Ma(e) {
        let t = 0;
        for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t++;
        return t
    }

    function Na(e, t) {
        for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t(n, e[n])
    }
    B.EMPTY_BYTE_STRING = new B(``);
    var V = class e {
        constructor() {
            this.exponent = 0, this.Ve = 0n, this.Te = 0n, this.Ie = [, , , , ].fill(0n), this.Ae = [, , , , , , ].fill(0n), this.Re = [, , , , , , ].fill(0n), this.Pe = [, , , , , , ].fill(0n), this.pe = Array(12).fill(0n)
        }
        static ye(t, n) {
            let r = new e;
            return r.parse(t, n), r
        }
        parse(t, n) {
            n += t.length - 1, this.exponent = 0, this.Ve = 0n, this.Te = 0n;
            let r = this.Pe,
                i = this.be(t, r);
            if (i == 0 && this.isEmpty(r) || (n += i) < e.we) return;
            if (n > e.ge) return void(this.exponent = Number(e.Fe));
            let a = this.ve(n, r);
            this.xe(n, a, r)
        }
        be(t, n) {
            for (let e = 0; e < 6; e++) n[e] = 0n;
            let r = 0;
            for (; r < t.length && t[r] == 0;) r += 1;
            if (r == t.length) return 0;
            let i = -r;
            if (t.length - r > e.De) {
                let n = t[e.De] >= 5,
                    a = Array(e.De).fill(0);
                for (let n = 0; n < e.De; n++) a[n] = t[n + r];
                n && (i += this.Ne(a)), t = a, r = 0
            }
            for (let e = t.length - 1; e >= r; e--) n[0] |= BigInt(t[e]) << 32n, this.Se(n);
            return i
        }
        Se(e) {
            let t = e.length;
            for (let n = 0; n < t; n++) {
                let r = e[n] % 10n;
                e[n] = e[n] / 10n, n + 1 < t && (e[n + 1] += r << 32n)
            }
        }
        isEmpty(e) {
            for (let t = 0; t < e.length; t++)
                if (e[t] != 0n) return !1;
            return !0
        }
        Ne(e) {
            for (let t = e.length - 1; t >= 0; t--) {
                if (e[t] != 9) return e[t] = e[t] + 1, 0;
                e[t] = 0
            }
            return e[0] = 1, 1
        }
        ve(t, n) {
            let r = n[0] << 31n | n[1] >> 1n,
                i = Number(r) / e.Ce;
            return Math.floor(Number(t) * e.Be + this.log2(i))
        }
        log2(t) {
            return e.Qe * Math.log(t)
        }
        xe(t, n, r) {
            let i = this.Ie;
            this.Oe(-n, i);
            let a = this.pe;
            this.Me(r, i, a), this.qe(a), BigInt(i[0]) != BigInt(-t) && this.qe(a), n += this.Le(a), (n += e.Ue) <= 0 || (n += this.$e(a), BigInt(n) >= e.Fe ? this.exponent = Number(e.Fe) : (this.exponent = Number(n), this.Ve = (a[0] << 32n) + a[1] & 18446744073709551615n, this.Te = (a[2] << 32n) + a[3] & 18446744073709551615n))
        }
        Oe(t, n) {
            if (t == 0) return void this.ke(e.je[0], n);
            let r = e.je;
            t < 0 && (t = -t, r = e.Ke);
            let i = e.ze,
                a = 32,
                o = !0;
            for (; t > 0;) t >= i && (o ? (this.ke(r[a], n), o = !1) : this.We(n, r[a], n), t -= i), --a, i *= .5
        }
        ke(e, t) {
            for (let n = 0; n < t.length; n++) t[n] = e[n]
        }
        We(e, t, n) {
            this.Ge(e, t, this.pe);
            let r = this.Je(this.pe);
            this.He(this.pe, n), n[0] = e[0] + t[0] + BigInt(r)
        }
        Ge(t, n, r) {
            for (let e = 0; e < r.length; e++) r[e] = 0n;
            this.Ye(t, this.Ae), this.Ye(n, this.Re);
            for (let t = 5; t >= 0; t--)
                for (let n = 5; n >= 0; n--) {
                    let i = this.Ae[t] * this.Re[n];
                    r[n + t + 1] = r[n + t + 1] + (i & e.Xe) & 18446744073709551615n, r[n + t] = r[n + t] + (i >> 32n) & 18446744073709551615n
                }
            for (let t = 11; t >= 1; t--) r[t - 1] = r[t - 1] + (r[t] >> 32n) & 18446744073709551615n, r[t] &= e.Xe
        }
        Je(e) {
            let t = 0;
            for (; this.Ze(e);) this.qe(e), --t;
            return t
        }
        Ze(e) {
            if (e[0] < 429496729n) return !0;
            if (e[0] > 429496729n) return !1;
            for (let t = 1; t < e.length; t++) {
                if (e[t] < 2576980377n) return !0;
                if (e[t] > 2576980377n) return !1
            }
            return !1
        }
        Me(t, n, r) {
            for (let e = 0; e < r.length; e++) r[e] = 0n;
            let i = this.Re;
            this.Ye(n, i);
            let a = t.length;
            for (let n = a - 1; n >= 0; n--)
                for (let o = a - 1; o >= 0; o--) {
                    let a = t[n] * i[o];
                    r[o + n + 1] = r[o + n + 1] + (a & e.Xe) & 18446744073709551615n, r[o + n] = r[o + n] + (a >> 32n) & 18446744073709551615n
                }
            for (let t = 11; t >= 1; t--) r[t - 1] = r[t - 1] + (r[t] >> 32n) & 18446744073709551615n, r[t] &= e.Xe
        }
        qe(t) {
            let n = t.length - 1;
            t[0] &= e.Xe, t[n] *= 10n;
            for (let r = n - 1; r >= 0; r--) t[r] = 10n * t[r] + (t[r + 1] >> 32n) & 18446744073709551615n, t[r + 1] &= e.Xe
        }
        Le(t) {
            let n = 31 - e.et(t[0]);
            return n != 0 && this.tt(t, n), n
        }
        $e(t) {
            return this.rt(t, 5, 100n), this.rt(t, 4, 2147483648n), (t[0] & e.nt << 1n) == 0n ? 0 : (this.tt(t, 1), 1)
        }
        He(e, t) {
            t[1] = (e[0] << 32n) + e[1], t[2] = (e[2] << 32n) + e[3], t[3] = (e[4] << 32n) + e[5]
        }
        Ye(t, n) {
            n[0] = t[1] >> 32n, n[1] = t[1] & e.Xe, n[2] = t[2] >> 32n, n[3] = t[2] & e.Xe, n[4] = t[3] >> 32n, n[5] = t[3] & e.Xe
        }
        tt(t, n) {
            let r = t.length - 1,
                i = BigInt(32 - Math.abs(n));
            if (n > 0) {
                let a = BigInt(n);
                for (let n = r + 1 - 1; n >= 1; n--) t[n] = t[n] >> a | t[n - 1] << i & e.Xe;
                t[0] >>= a
            } else if (n < 0) {
                let a = BigInt(-n);
                t[0] = 18446744073709551615n & (t[0] << a | t[1] >> i);
                for (let n = 1; n < r; n++) t[n] = 18446744073709551615n & (t[n] << a & e.Xe | t[n + 1] >> i);
                t[r] = t[r] << a & e.Xe
            }
        }
        rt(t, n, r) {
            let i = n;
            t[i] = t[i] + r & 18446744073709551615n;
            for (let n = i + 1 - 1; n >= 1 && (t[n] & e.nt) != 0n; n--) t[n] &= e.Xe, t[n - 1] += 1n
        }
        static et(e) {
            let t = Number(e >> 32n);
            return t == 0 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e))) : Math.clz32(t)
        }
    };
    V.De = 59, V.ge = 646456993, V.we = -646457032, V.Ce = 0xccccccccccccd00, V.it = 9223372036854775808n, V.ze = 2147483648, V.Xe = 4294967295n, V.nt = 18446744069414584320n, V.Be = Math.log(10) / Math.log(2), V.Qe = 1 / Math.log(2), V.Ue = 2147483647, V.Fe = 4294967295n, V.je = [
        [1n, 1844674407370955161n, 11068046444225730969n, 11068046444225730970n],
        [1n, 3689348814741910323n, 3689348814741910323n, 3689348814741910324n],
        [1n, 7378697629483820646n, 7378697629483820646n, 7378697629483820647n],
        [2n, 2951479051793528258n, 10330176681277348904n, 17708874310761169552n],
        [3n, 4722366482869645213n, 12838933875301847924n, 13576803638250229990n],
        [5n, 12089258196146291747n, 1139270913992301907n, 14834133714314273028n],
        [10n, 7922816251426433759n, 6537434485812897421n, 10943610198455522670n],
        [20n, 3402823669209384634n, 11690551640656395617n, 434502812078806219n],
        [39n, 6277101735386680763n, 15417593589425144845n, 4980338030897529499n],
        [78n, 2135987035920910082n, 7286864317269821293n, 1470929914900401402n],
        [155n, 2473304014731045340n, 11160745210636643808n, 17197624135881608752n],
        [309n, 3316158518186977171n, 1610101194367568473n, 2505321366944869367n],
        [617n, 5961435402259919231n, 8541288306462491492n, 12917583404895345239n],
        [1234n, 1926557440885621868n, 10330761220174613655n, 4973663491106771606n],
        [2467n, 2012075170664720308n, 5203521067837755057n, 4252902708988064798n],
        [4933n, 2194667241128661798n, 9997912988788550371n, 2882452207710407228n],
        [9865n, 2611064738599533141n, 4667649273809606933n, 5480838552042273826n],
        [19729n, 3695860387023220540n, 11618221355217427600n, 15743111447059609512n],
        [39457n, 7404766904006053691n, 12160444268087321627n, 5501995613499181412n],
        [78914n, 2972371312984624324n, 9931534487804675078n, 3934513978629065883n],
        [157827n, 4789458338529041696n, 8874761816389274466n, 17334709082760258060n],
        [315653n, 12435208666009569532n, 53738705337609241n, 5451751215914427447n],
        [631306n, 8382748410739091470n, 5595760811601129281n, 5808897528453025485n],
        [1262612n, 3809369861530133413n, 7258727891356815428n, 12698775008535499593n],
        [2525223n, 7866590810795563528n, 11575482952928815984n, 1738499114246505760n],
        [5050446n, 3354697757892663011n, 3122677384963859433n, 1903788099230575219n],
        [10100891n, 6100804023648459231n, 15587055094752631951n, 12467802392503039034n],
        [20201782n, 2017689928707321463n, 11400993815251097644n, 15657595017903947855n],
        [40403563n, 2206932904874568912n, 10086775996354462822n, 7871099721466003992n],
        [80807125n, 2640331988754402584n, 17494500724586232665n, 12073153853204213065n],
        [161614249n, 3779178039757925203n, 4593549380955514492n, 2162745452984644395n],
        [323228497n, 7742388900241556266n, 8212051283157458959n, 10362106829961871628n],
        [646456994n, 3249602512132054904n, 4645955491659115631n, 2401850457105738694n]
    ], V.Ke = [
        [1n, 1844674407370955161n, 11068046444225730969n, 11068046444225730970n],
        [0n, 9223372036854775808n, 0n, 0n],
        [0n, 4611686018427387904n, 0n, 1n],
        [-1n, 11529215046068469760n, 0n, 0n],
        [-2n, 7205759403792793600n, 0n, 0n],
        [-4n, 2814749767106560000n, 0n, 1n],
        [-9n, 4294967296000000000n, 0n, 1n],
        [-19n, 10000000000000000000n, 0n, 0n],
        [-38n, 5421010862427522170n, 687399551400673280n, 1n],
        [-77n, 15930919111324522770n, 5327493063679123134n, 12292710897160462338n],
        [-154n, 13758210268297397763n, 12320534732722919674n, 6675599427733050225n],
        [-308n, 10261342003245940623n, 6273243709394548296n, 6440670082096085128n],
        [-616n, 5708060961156115120n, 9326959349272872362n, 14394422795431165174n],
        [-1233n, 17662715873372225491n, 16018126490311694428n, 5356816969625239316n],
        [-2466n, 16912010638674145271n, 1614368466976504750n, 8601533998869527035n],
        [-4932n, 15504964057600816844n, 16725227620538152213n, 14050867044384726477n],
        [-9864n, 13032322097974936284n, 15317032172363146549n, 6308761762498734157n],
        [-19728n, 9207121787276552771n, 2686637268731583271n, 6864278666688451401n],
        [-39456n, 4595450084145690875n, 7667683976197477395n, 449294573396472465n],
        [-78913n, 11448178275521484223n, 3110751028328854690n, 1120171678522345134n],
        [-157826n, 7104819436125367673n, 14991248556251613302n, 16820949487516534012n],
        [-315652n, 2736442757499254003n, 4679685605244421446n, 11731094814065673062n],
        [-631305n, 4059317424879466168n, 1990423776449209129n, 14056183348504135159n],
        [-1262611n, 8932773117080711014n, 7396631747502695834n, 11647671188648399829n],
        [-2525222n, 4325665019387541401n, 14660155504483916480n, 5763493405214599753n],
        [-5050445n, 10143458262979115930n, 7822744214343089676n, 1615945487545495999n],
        [-10100890n, 5577664281657086504n, 2124849129118726579n, 8904011362647467789n],
        [-20201781n, 16864948477933278509n, 13298207519877393505n, 10179411950183364575n],
        [-40403562n, 15418790764745900618n, 12109694407689697456n, 12044714451038874750n],
        [-80807124n, 12887862903992969105n, 14515304112506087704n, 320416584029509902n],
        [-161614248n, 9004136966850474441n, 7308686012685280919n, 1358577080284203015n],
        [-323228496n, 4395056503947017296n, 13747437776819292273n, 16250244679374086836n],
        [-646456993n, 10471507381303696026n, 4273141307571403437n, 18050914191569890740n]
    ];
    var H = class e {
        constructor(e, t, n, r) {
            this.negative = e, this.st = t, this.Ve = n, this.Te = r
        }
        exponent() {
            return this.st - V.Ue
        }
        ot() {
            return this.st === 0 && this.Ve === 0n && this.Te === 0n
        }
        ut() {
            return this.st === O(e, z, `f`, wa) && this.Ve === 0n && this.Te === 0n
        }
        isNaN() {
            return this.st === O(e, z, `f`, wa) && (this.Ve !== 0n || this.Te !== 0n)
        }
        compareTo(e) {
            if (this.isNaN()) return +!e.isNaN();
            if (e.isNaN()) return -1;
            let t, n;
            if (this.negative) {
                if (!e.negative) return -1;
                t = 1, n = -1
            } else {
                if (e.negative) return 1;
                t = -1, n = 1
            }
            return this.st < e.st ? t : this.st > e.st ? n : this.Ve < e.Ve ? t : this.Ve > e.Ve ? n : this.Te < e.Te ? t : this.Te > e.Te ? n : 0
        }
        debug() {
            return (this.negative ? `+` : `-`) + O(e, z, `m`, Ta).call(e, this.Ve) + O(e, z, `m`, Ta).call(e, this.Te) + `*2^` + this.exponent()
        }
        static fromNumber(t) {
            if (isNaN(t)) return e.NaN;
            if (!isFinite(t)) return t < 0 ? e._t : e.ct;
            if (t === 0) return Math.sign(1 / t) > 0 ? e.lt : e.ft;
            let n = new DataView(new ArrayBuffer(8));
            n.setFloat64(0, t);
            let r = n.getBigUint64(0),
                i = BigInt.asUintN(64, r << 12n),
                a = 2047 & Number(r >> 52n);
            if (a === 0) {
                let e = V.et(i);
                i = e < 63 ? i << BigInt(e + 1) : 0n, a = -e
            }
            return new e(t < 0, O(e, z, `m`, Oa).call(e, a - 1023), i, 0n)
        }
        static fromString(t) {
            if (t === `NaN`) return e.NaN;
            if (t === `-Infinity`) return e._t;
            if (t === `Infinity` || t === `+Infinity`) return e.ct;
            let n = Array(t.length).fill(0),
                r = 0,
                i = 0,
                a = 0,
                o = !1;
            for (t[r] === `-` ? (o = !0, r++) : t[r] === `+` && r++; O(e, z, `m`, Ea).call(e, t, r);) n[i++] = O(e, z, `m`, Da).call(e, t, r++);
            if (t[r] === `.`) {
                let o = ++r;
                for (; O(e, z, `m`, Ea).call(e, t, r);) n[i++] = O(e, z, `m`, Da).call(e, t, r++);
                a = o - r
            }
            if (t[r] === `e` || t[r] === `E`) {
                let n = 0;
                r++;
                let i = 1;
                t[r] === `-` ? (i = -1, r++) : t[r] === `+` && r++;
                let o = r;
                for (; O(e, z, `m`, Ea).call(e, t, r);)
                    if (n = 10 * n + O(e, z, `m`, Da).call(e, t, r++), r - o > 9) throw Error(`Exponent too large ` + t);
                if (r === o) throw Error(`Invalid number ` + t);
                a += n * i
            }
            if (i === 0 || r !== t.length) throw Error(`Invalid number ` + t);
            let s = V.ye(n.slice(0, i), a);
            return new e(o, s.exponent, s.Ve, s.Te)
        }
    };
    z = H, Ta = function(e) {
        return e.toString(16).padStart(16, `0`)
    }, Ea = function(e, t) {
        let n = e.codePointAt(t);
        return n !== void 0 && n >= 48 && n <= 57
    }, Da = function(e, t) {
        return e.codePointAt(t) - 48
    }, Oa = function(e) {
        return e + V.Ue
    }, wa = {
        value: Number(V.Fe)
    }, H.lt = new H(!1, 0, 0n, 0n), H.ft = new H(!0, 0, 0n, 0n), H.NaN = new H(!1, O(H, z, `f`, wa), 1n << 63n, 0n), H._t = new H(!0, O(H, z, `f`, wa), 0n, 0n), H.ct = new H(!1, O(H, z, `f`, wa), 0n, 0n), new H(!0, O(H, z, `m`, Oa).call(H, 63), 0n, 0n), new H(!1, O(H, z, `m`, Oa).call(H, 0), 0n, 0n), new H(!0, O(H, z, `m`, Oa).call(H, 0), 0n, 0n);
    var Pa = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);

    function Fa(e) {
        if (j(!!e, 39018), typeof e == `string`) {
            let t = 0,
                n = Pa.exec(e);
            if (j(!!n, 46558, {
                    timestamp: e
                }), n[1]) {
                let e = n[1];
                e = (e + `000000000`).substr(0, 9), t = Number(e)
            }
            let r = new Date(e);
            return {
                seconds: Math.floor(r.getTime() / 1e3),
                nanos: t
            }
        }
        return {
            seconds: U(e.seconds),
            nanos: U(e.nanos)
        }
    }

    function U(e) {
        return typeof e == `number` ? e : typeof e == `string` ? Number(e) : 0
    }

    function Ia(e) {
        return typeof e == `string` ? B.fromBase64String(e) : B.fromUint8Array(e)
    }

    function W(e, t) {
        let n = {
            typeString: e
        };
        return t && (n.value = t), n
    }

    function La(e, t) {
        if (!fa(e)) throw new N(M.INVALID_ARGUMENT, `JSON must be an object`);
        let n;
        for (let r in t)
            if (t[r]) {
                let i = t[r].typeString,
                    a = `value` in t[r] ? {
                        value: t[r].value
                    } : void 0,
                    o = t[r].optional;
                if (!(r in e)) {
                    if (o) continue;
                    n = `JSON missing required field: '${r}'`;
                    break
                }
                let s = e[r];
                if (i && typeof s !== i) {
                    n = `JSON field '${r}' must be a ${i}.`;
                    break
                }
                if (a !== void 0 && s !== a.value) {
                    n = `Expected '${r}' field to equal '${a.value}'`;
                    break
                }
            } if (n) throw new N(M.INVALID_ARGUMENT, n);
        return !0
    }
    var Ra = -62135596800,
        za = 1e6,
        G = class e {
            static now() {
                return e.fromMillis(Date.now())
            }
            static fromDate(t) {
                return e.fromMillis(t.getTime())
            }
            static fromMillis(t) {
                let n = Math.floor(t / 1e3),
                    r = Math.floor((t - 1e3 * n) * za);
                return new e(n, r)
            }
            static fromInstant(t) {
                if (!t || typeof t.ht != `bigint`) throw new N(M.INVALID_ARGUMENT, `Invalid Temporal.Instant object provided.`);
                return e._fromEpochNanoseconds(t.ht)
            }
            static _fromEpochNanoseconds(t) {
                let n, r;
                if (t >= 0n) n = Number(t / 1000000000n), r = Number(t % 1000000000n);
                else {
                    let e = t % 1000000000n;
                    e === 0n ? (n = Number(t / 1000000000n), r = 0) : (n = Number(t / 1000000000n - 1n), r = Number(e + 1000000000n))
                }
                return new e(n, r)
            }
            constructor(e, t) {
                if (this.seconds = e, this.nanoseconds = t, t < 0 || t >= 1e9) throw new N(M.INVALID_ARGUMENT, `Timestamp nanoseconds out of range: ` + t);
                if (e < Ra || e >= 253402300800) throw new N(M.INVALID_ARGUMENT, `Timestamp seconds out of range: ` + e)
            }
            toDate() {
                return new Date(this.toMillis())
            }
            toMillis() {
                return 1e3 * this.seconds + this.nanoseconds / za
            }
            toInstant() {
                if (typeof Temporal > `u` || !Temporal.Instant) throw new N(M.FAILED_PRECONDITION, `The Temporal object is not available in the current environment.`);
                let e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
                return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)
            }
            _compareTo(e) {
                return this.seconds === e.seconds ? P(this.nanoseconds, e.nanoseconds) : P(this.seconds, e.seconds)
            }
            isEqual(e) {
                return e.seconds === this.seconds && e.nanoseconds === this.nanoseconds
            }
            toString() {
                return `Timestamp(seconds=` + this.seconds + `, nanoseconds=` + this.nanoseconds + `)`
            }
            toJSON() {
                return {
                    type: e._jsonSchemaVersion,
                    seconds: this.seconds,
                    nanoseconds: this.nanoseconds
                }
            }
            static fromJSON(t) {
                if (La(t, e._jsonSchema)) return new e(t.seconds, t.nanoseconds)
            }
            valueOf() {
                let e = this.seconds - Ra;
                return String(e).padStart(12, `0`) + `.` + String(this.nanoseconds).padStart(9, `0`)
            }
        };
    G._jsonSchemaVersion = `firestore/timestamp/1.0`, G._jsonSchema = {
        type: W(`string`, G._jsonSchemaVersion),
        seconds: W(`number`),
        nanoseconds: W(`number`)
    };

    function Ba(e) {
        return (e?.mapValue?.fields || {}).__type__?.stringValue === `server_timestamp`
    }

    function Va(e) {
        let t = e.mapValue.fields.__previous_value__;
        return Ba(t) ? Va(t) : t
    }

    function Ha(e) {
        let t = Fa(e.mapValue.fields.__local_write_time__.timestampValue);
        return new G(t.seconds, t.nanos)
    }
    var Ua = `__type__`,
        Wa = `__vector__`,
        Ga = `value`,
        Ka = `server_timestamp`,
        qa = `__min__`,
        Ja = `__max__`,
        K = `__regex__`,
        Ya = `pattern`,
        Xa = `options`,
        Za = `__oid__`,
        Qa = `__int__`,
        $a = `__decimal128__`,
        eo = `__request_timestamp__`,
        to = `seconds`,
        no = `increment`,
        ro = `__binary__`,
        io = {},
        q, J;
    (J = q ||= {}).dt = `regexValue`, J.Et = `bsonObjectIdValue`, J.Vt = `int32Value`, J.Tt = `decimal128Value`, J.It = `bsonTimestampValue`, J.At = `bsonBinaryValue`, J.Rt = `minKeyValue`, J.Pt = `maxKeyValue`, J.yt = `maxValue`, J.bt = `vectorValue`, J.wt = `serverTimestampValue`, J.gt = `regularMapValue`;
    var ao = {
            [Wa]: q.bt,
            [Ja]: q.yt,
            [Ka]: q.wt
        },
        oo = {
            [K]: q.dt,
            [Za]: q.Et,
            [Qa]: q.Vt,
            [$a]: q.Tt,
            [eo]: q.It,
            [ro]: q.At,
            [qa]: q.Rt,
            [Ja]: q.Pt
        };

    function so(e) {
        if (`nullValue` in e) return 0;
        if (`booleanValue` in e) return 2;
        if (`integerValue` in e || `doubleValue` in e) return 3;
        if (`timestampValue` in e) return 4;
        if (`stringValue` in e) return 7;
        if (`bytesValue` in e) return 8;
        if (`referenceValue` in e) return 9;
        if (`geoPointValue` in e) return 11;
        if (`arrayValue` in e) return 13;
        if (!(`mapValue` in e)) return A(28295, {
            value: e
        });
        switch (function(e) {
                if (!e.mapValue?.fields) return q.gt;
                let t = e.mapValue.fields,
                    n = t[Ua]?.stringValue;
                return n && ao[n] ? ao[n] : Ma(t) === 1 ? oo[Object.keys(t)[0]] ?? q.gt : q.gt
            }(e)) {
            case q.wt:
                return 6;
            case q.yt:
                return 9007199254740991;
            case q.bt:
                return 14;
            case q.dt:
                return 12;
            case q.Et:
                return 10;
            case q.Vt:
            case q.Tt:
                return 3;
            case q.It:
                return 5;
            case q.At:
                return 8;
            case q.Rt:
                return 1;
            case q.Pt:
                return 16;
            default:
                return 15
        }
    }

    function co(e, t, n) {
        if (e === t) return !0;
        let r = so(e);
        if (r !== so(t)) return !1;
        switch (r) {
            case 0:
            case 9007199254740991:
            case 16:
            case 1:
                return !0;
            case 2:
                return e.booleanValue === t.booleanValue;
            case 6:
                return Ha(e).isEqual(Ha(t));
            case 4:
                return function(e, t) {
                    if (typeof e.timestampValue == `string` && typeof t.timestampValue == `string` && e.timestampValue.length === t.timestampValue.length) return e.timestampValue === t.timestampValue;
                    let n = Fa(e.timestampValue),
                        r = Fa(t.timestampValue);
                    return n.seconds === r.seconds && n.nanos === r.nanos
                }(e, t);
            case 7:
                return e.stringValue === t.stringValue;
            case 8:
                return function(e, t) {
                    return xo(e, t) === 0
                }(e, t);
            case 9:
                return e.referenceValue === t.referenceValue;
            case 11:
                return function(e, t) {
                    return U(e.geoPointValue.latitude) === U(t.geoPointValue.latitude) && U(e.geoPointValue.longitude) === U(t.geoPointValue.longitude)
                }(e, t);
            case 3:
                return function(e, t, n) {
                    if (To(e) && To(t)) return ho(e, t) === 0;
                    if (`integerValue` in e && `integerValue` in t || Eo(e) && Eo(t)) return fo(e) === fo(t);
                    let r, i;
                    return !(`doubleValue` in e) || !(`doubleValue` in t) ? !1 : (r = U(e.doubleValue), i = U(t.doubleValue), r === i ? ya(r) === ya(i) : !!(n === void 0 || n.vt) && isNaN(r) && isNaN(i))
                }(e, t, n);
            case 13:
                return aa(e.arrayValue.values || [], t.arrayValue.values || [], ((e, t) => co(e, t, n)));
            case 14:
            case 15:
                return function(e, t, n) {
                    let r = e.mapValue.fields || {},
                        i = t.mapValue.fields || {};
                    if (Ma(r) !== Ma(i)) return !1;
                    for (let e in r)
                        if (r.hasOwnProperty(e) && (i[e] === void 0 || !co(r[e], i[e], n))) return !1;
                    return !0
                }(e, t, n);
            case 5:
                return yo(e, t) === 0;
            case 12:
                return So(e, t) === 0;
            case 10:
                return Co(e, t) === 0;
            default:
                return A(52216, {
                    left: e
                })
        }
    }

    function lo(e, t) {
        return (e.values || []).find((e => co(e, t))) !== void 0
    }

    function uo(e, t) {
        if (e === t) return 0;
        let n = so(e),
            r = so(t);
        if (n !== r) return P(n, r);
        switch (n) {
            case 0:
            case 1:
            case 16:
            case 9007199254740991:
                return 0;
            case 2:
                return P(e.booleanValue, t.booleanValue);
            case 3:
                return mo(e, t);
            case 4:
                return _o(e.timestampValue, t.timestampValue);
            case 6:
                return _o(Ha(e), Ha(t));
            case 7:
                return ta(e.stringValue, t.stringValue);
            case 8:
                return xo(e, t);
            case 9:
                return function(e, t) {
                    let n = e.split(`/`),
                        r = t.split(`/`);
                    for (let e = 0; e < n.length && e < r.length; e++) {
                        let t = P(n[e], r[e]);
                        if (t !== 0) return t
                    }
                    return P(n.length, r.length)
                }(e.referenceValue, t.referenceValue);
            case 11:
                return function(e, t) {
                    let n = P(U(e.latitude), U(t.latitude));
                    return n === 0 ? P(U(e.longitude), U(t.longitude)) : n
                }(e.geoPointValue, t.geoPointValue);
            case 13:
                return vo(e.arrayValue, t.arrayValue);
            case 14:
                return function(e, t) {
                    let n = e.fields || {},
                        r = t.fields || {},
                        i = n[Ga]?.arrayValue,
                        a = r[Ga]?.arrayValue,
                        o = P(i?.values?.length || 0, a?.values?.length || 0);
                    return o === 0 ? vo(i, a) : o
                }(e.mapValue, t.mapValue);
            case 15:
                return function(e, t) {
                    if (e === io && t === io) return 0;
                    if (e === io) return 1;
                    if (t === io) return -1;
                    let n = e.fields || {},
                        r = Object.keys(n),
                        i = t.fields || {},
                        a = Object.keys(i);
                    r.sort(), a.sort();
                    for (let e = 0; e < r.length && e < a.length; ++e) {
                        let t = ta(r[e], a[e]);
                        if (t !== 0) return t;
                        let o = uo(n[r[e]], i[a[e]]);
                        if (o !== 0) return o
                    }
                    return P(r.length, a.length)
                }(e.mapValue, t.mapValue);
            case 5:
                return yo(e, t);
            case 12:
                return So(e, t);
            case 10:
                return Co(e, t);
            default:
                throw A(23264, {
                    xt: n
                })
        }
    }

    function fo(e) {
        let t;
        return t = Eo(e) ? e.mapValue.fields[Qa].integerValue : e.integerValue || e.doubleValue, U(t)
    }

    function po(e) {
        return e.mapValue.fields[$a].stringValue
    }

    function mo(e, t) {
        if (To(e) || To(t)) return ho(e, t);
        let n = fo(e),
            r = fo(t);
        return isNaN(n) ? isNaN(r) ? 0 : -1 : isNaN(r) ? 1 : P(n, r)
    }

    function ho(e, t) {
        let n = go(e),
            r = go(t);
        return n.ot() && r.ot() ? 0 : n.isNaN() ? r.isNaN() ? 0 : -1 : r.isNaN() ? 1 : n.compareTo(r)
    }

    function go(e) {
        return To(e) ? H.fromString(po(e)) : H.fromNumber(fo(e))
    }

    function _o(e, t) {
        if (typeof e == `string` && typeof t == `string` && e.length === t.length) return P(e, t);
        let n = Fa(e),
            r = Fa(t),
            i = P(n.seconds, r.seconds);
        return i === 0 ? P(n.nanos, r.nanos) : i
    }

    function vo(e, t) {
        let n = e.values || [],
            r = t.values || [];
        for (let e = 0; e < n.length && e < r.length; ++e) {
            let t = uo(n[e], r[e]);
            if (t !== void 0 && t !== 0) return t
        }
        return P(n.length, r.length)
    }

    function yo(e, t) {
        let n = e.mapValue.fields?.[eo].mapValue?.fields?.[to],
            r = t.mapValue.fields?.[eo].mapValue?.fields?.[to],
            i = e.mapValue.fields?.[eo].mapValue?.fields?.[no],
            a = t.mapValue.fields?.[eo].mapValue?.fields?.[no],
            o = mo(n, r);
        return o === 0 ? mo(i, a) : o
    }

    function bo(e) {
        if (`bytesValue` in e) return {
            subtype: 0,
            bytes: Ia(e.bytesValue)
        };
        let t = e.mapValue?.fields?.[ro]?.bytesValue;
        if (!t) throw Error(`Received incorrect value for BsonBinaryData`);
        let n = Ia(t).toUint8Array();
        if (n.length === 0) throw Error(`Received empty bytesValue for BsonBinaryData`);
        let r = n[0],
            i = n.slice(1);
        return {
            subtype: r,
            bytes: B.fromUint8Array(i)
        }
    }

    function xo(e, t) {
        let n = bo(e),
            r = bo(t);
        return n.subtype === r.subtype ? n.bytes.compareTo(r.bytes) : n.subtype < r.subtype ? -1 : 1
    }

    function So(e, t) {
        let n = e.mapValue.fields,
            r = n?.[K]?.mapValue?.fields?.[Ya]?.stringValue ?? ``,
            i = n?.[K]?.mapValue?.fields?.[Xa]?.stringValue ?? ``,
            a = t.mapValue.fields,
            o = a?.[K]?.mapValue?.fields?.[Ya]?.stringValue ?? ``,
            s = a?.[K]?.mapValue?.fields?.[Xa]?.stringValue ?? ``,
            c = ta(r, o);
        return c === 0 ? P(i, s) : c
    }

    function Co(e, t) {
        return ta(e.mapValue.fields?.[Za]?.stringValue ?? ``, t.mapValue.fields?.[Za]?.stringValue ?? ``)
    }

    function wo(e, t) {
        return {
            referenceValue: `projects/${e.projectId}/databases/${e.database}/documents/${t.path.canonicalString()}`
        }
    }

    function To(e) {
        if (!e.mapValue?.fields) return !1;
        let t = e.mapValue.fields;
        return Ma(t) === 1 && t[$a] && !!t[$a].stringValue
    }

    function Eo(e) {
        if (!e.mapValue?.fields) return !1;
        let t = e.mapValue.fields;
        return Ma(t) === 1 && t[Qa]?.integerValue !== void 0
    }

    function Do(e) {
        return !!e && `arrayValue` in e
    }

    function Oo(e) {
        return !!e && `nullValue` in e
    }

    function ko(e) {
        return !(! function(e) {
            return !!e && `doubleValue` in e
        }(e) || !isNaN(Number(e.doubleValue))) || !(!To(e) || po(e) !== `NaN`)
    }

    function Ao(e) {
        return !!e && `mapValue` in e
    }

    function jo(e) {
        if (e.geoPointValue) return {
            geoPointValue: {
                ...e.geoPointValue
            }
        };
        if (e.timestampValue && typeof e.timestampValue == `object`) return {
            timestampValue: {
                ...e.timestampValue
            }
        };
        if (e.mapValue) {
            let t = {
                mapValue: {
                    fields: {}
                }
            };
            return Na(e.mapValue.fields, ((e, n) => t.mapValue.fields[e] = jo(n))), t
        }
        if (e.arrayValue) {
            let t = {
                arrayValue: {
                    values: []
                }
            };
            for (let n = 0; n < (e.arrayValue.values || []).length; ++n) t.arrayValue.values[n] = jo(e.arrayValue.values[n]);
            return t
        }
        return {
            ...e
        }
    }
    new Set(Object.values(oo));
    var Mo = class {
            constructor(e, t) {
                this.position = e, this.inclusive = t
            }
        },
        No = class {},
        Y = class e extends No {
            constructor(e, t, n) {
                super(), this.field = e, this.op = t, this.value = n
            }
            static create(t, n, r) {
                return t.isKeyField() ? n === `in` || n === `not-in` ? this.createKeyFieldInFilter(t, n, r) : new Fo(t, n, r) : n === `array-contains` ? new zo(t, r) : n === `in` ? new Bo(t, r) : n === `not-in` ? new Vo(t, r) : n === `array-contains-any` ? new Ho(t, r) : new e(t, n, r)
            }
            static createKeyFieldInFilter(e, t, n) {
                return t === `in` ? new Io(e, n) : new Lo(e, n)
            }
            matches(e) {
                let t = e.data.field(this.field);
                return this.op === `!=` ? t !== null && t.nullValue === void 0 && this.matchesComparison(uo(t, this.value)) : t !== null && so(this.value) === so(t) && this.matchesComparison(uo(t, this.value))
            }
            matchesComparison(e) {
                switch (this.op) {
                    case `<`:
                        return e < 0;
                    case `<=`:
                        return e <= 0;
                    case `==`:
                        return e === 0;
                    case `!=`:
                        return e !== 0;
                    case `>`:
                        return e > 0;
                    case `>=`:
                        return e >= 0;
                    default:
                        return A(47266, {
                            operator: this.op
                        })
                }
            }
            isInequality() {
                return [`<`, `<=`, `>`, `>=`, `!=`, `not-in`].indexOf(this.op) >= 0
            }
            getFlattenedFilters() {
                return [this]
            }
            getFilters() {
                return [this]
            }
        },
        Po = class e extends No {
            constructor(e, t) {
                super(), this.filters = e, this.op = t, this.Dt = null
            }
            static create(t, n) {
                return new e(t, n)
            }
            matches(e) {
                return function(e) {
                    return e.op === `and`
                }(this) ? this.filters.find((t => !t.matches(e))) === void 0 : this.filters.find((t => t.matches(e))) !== void 0
            }
            getFlattenedFilters() {
                return this.Dt !== null || (this.Dt = this.filters.reduce(((e, t) => e.concat(t.getFlattenedFilters())), [])), this.Dt
            }
            getFilters() {
                return Object.assign([], this.filters)
            }
        },
        Fo = class extends Y {
            constructor(e, t, n) {
                super(e, t, n), this.key = L.fromName(n.referenceValue)
            }
            matches(e) {
                let t = L.comparator(e.key, this.key);
                return this.matchesComparison(t)
            }
        },
        Io = class extends Y {
            constructor(e, t) {
                super(e, `in`, t), this.keys = Ro(`in`, t)
            }
            matches(e) {
                return this.keys.some((t => t.isEqual(e.key)))
            }
        },
        Lo = class extends Y {
            constructor(e, t) {
                super(e, `not-in`, t), this.keys = Ro(`not-in`, t)
            }
            matches(e) {
                return !this.keys.some((t => t.isEqual(e.key)))
            }
        };

    function Ro(e, t) {
        return (t.arrayValue?.values || []).map((e => L.fromName(e.referenceValue)))
    }
    var zo = class extends Y {
            constructor(e, t) {
                super(e, `array-contains`, t)
            }
            matches(e) {
                let t = e.data.field(this.field);
                return Do(t) && lo(t.arrayValue, this.value)
            }
        },
        Bo = class extends Y {
            constructor(e, t) {
                super(e, `in`, t)
            }
            matches(e) {
                let t = e.data.field(this.field);
                return t !== null && lo(this.value.arrayValue, t)
            }
        },
        Vo = class extends Y {
            constructor(e, t) {
                super(e, `not-in`, t)
            }
            matches(e) {
                if (lo(this.value.arrayValue, {
                        nullValue: `NULL_VALUE`
                    })) return !1;
                let t = e.data.field(this.field);
                return t !== null && t.nullValue === void 0 && !lo(this.value.arrayValue, t)
            }
        },
        Ho = class extends Y {
            constructor(e, t) {
                super(e, `array-contains-any`, t)
            }
            matches(e) {
                let t = e.data.field(this.field);
                return !(!Do(t) || !t.arrayValue.values) && t.arrayValue.values.some((e => lo(this.value.arrayValue, e)))
            }
        },
        Uo = class {
            constructor(e, t = `asc`) {
                this.field = e, this.dir = t
            }
        },
        X = class e {
            static fromTimestamp(t) {
                return new e(t)
            }
            static min() {
                return new e(new G(0, 0))
            }
            static max() {
                return new e(new G(253402300799, 999999999))
            }
            constructor(e) {
                this.timestamp = e
            }
            compareTo(e) {
                return this.timestamp._compareTo(e.timestamp)
            }
            isEqual(e) {
                return this.timestamp.isEqual(e.timestamp)
            }
            toMicroseconds() {
                return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1e3
            }
            toString() {
                return `SnapshotVersion(` + this.timestamp.toString() + `)`
            }
            toTimestamp() {
                return this.timestamp
            }
        },
        Wo = class e {
            constructor(e, t) {
                this.comparator = e, this.root = t || Ko.EMPTY
            }
            insert(t, n) {
                return new e(this.comparator, this.root.insert(t, n, this.comparator).copy(null, null, Ko.BLACK, null, null))
            }
            remove(t) {
                return new e(this.comparator, this.root.remove(t, this.comparator).copy(null, null, Ko.BLACK, null, null))
            }
            get(e) {
                let t = this.root;
                for (; !t.isEmpty();) {
                    let n = this.comparator(e, t.key);
                    if (n === 0) return t.value;
                    n < 0 ? t = t.left : n > 0 && (t = t.right)
                }
                return null
            }
            indexOf(e) {
                let t = 0,
                    n = this.root;
                for (; !n.isEmpty();) {
                    let r = this.comparator(e, n.key);
                    if (r === 0) return t + n.left.size;
                    r < 0 ? n = n.left : (t += n.left.size + 1, n = n.right)
                }
                return -1
            }
            isEmpty() {
                return this.root.isEmpty()
            }
            get size() {
                return this.root.size
            }
            minKey() {
                return this.root.minKey()
            }
            maxKey() {
                return this.root.maxKey()
            }
            inorderTraversal(e) {
                return this.root.inorderTraversal(e)
            }
            forEach(e) {
                this.inorderTraversal(((t, n) => (e(t, n), !1)))
            }
            toString() {
                let e = [];
                return this.inorderTraversal(((t, n) => (e.push(`${t}:${n}`), !1))), `{${e.join(`, `)}}`
            }
            reverseTraversal(e) {
                return this.root.reverseTraversal(e)
            }
            getIterator() {
                return new Go(this.root, null, this.comparator, !1)
            }
            getIteratorFrom(e) {
                return new Go(this.root, e, this.comparator, !1)
            }
            getReverseIterator() {
                return new Go(this.root, null, this.comparator, !0)
            }
            getReverseIteratorFrom(e) {
                return new Go(this.root, e, this.comparator, !0)
            }
        },
        Go = class {
            constructor(e, t, n, r) {
                this.isReverse = r, this.nodeStack = [];
                let i = 1;
                for (; !e.isEmpty();)
                    if (i = t ? n(e.key, t) : 1, t && r && (i *= -1), i < 0) e = this.isReverse ? e.left : e.right;
                    else {
                        if (i === 0) {
                            this.nodeStack.push(e);
                            break
                        }
                        this.nodeStack.push(e), e = this.isReverse ? e.right : e.left
                    }
            }
            getNext() {
                let e = this.nodeStack.pop(),
                    t = {
                        key: e.key,
                        value: e.value
                    };
                if (this.isReverse)
                    for (e = e.left; !e.isEmpty();) this.nodeStack.push(e), e = e.right;
                else
                    for (e = e.right; !e.isEmpty();) this.nodeStack.push(e), e = e.left;
                return t
            }
            hasNext() {
                return this.nodeStack.length > 0
            }
            peek() {
                if (this.nodeStack.length === 0) return null;
                let e = this.nodeStack[this.nodeStack.length - 1];
                return {
                    key: e.key,
                    value: e.value
                }
            }
        },
        Ko = class e {
            constructor(t, n, r, i, a) {
                this.key = t, this.value = n, this.color = r ?? e.RED, this.left = i ?? e.EMPTY, this.right = a ?? e.EMPTY, this.size = this.left.size + 1 + this.right.size
            }
            copy(t, n, r, i, a) {
                return new e(t ?? this.key, n ?? this.value, r ?? this.color, i ?? this.left, a ?? this.right)
            }
            isEmpty() {
                return !1
            }
            inorderTraversal(e) {
                return this.left.inorderTraversal(e) || e(this.key, this.value) || this.right.inorderTraversal(e)
            }
            reverseTraversal(e) {
                return this.right.reverseTraversal(e) || e(this.key, this.value) || this.left.reverseTraversal(e)
            }
            min() {
                return this.left.isEmpty() ? this : this.left.min()
            }
            minKey() {
                return this.min().key
            }
            maxKey() {
                return this.right.isEmpty() ? this.key : this.right.maxKey()
            }
            insert(e, t, n) {
                let r = this,
                    i = n(e, r.key);
                return r = i < 0 ? r.copy(null, null, null, r.left.insert(e, t, n), null) : i === 0 ? r.copy(null, t, null, null, null) : r.copy(null, null, null, null, r.right.insert(e, t, n)), r.fixUp()
            }
            removeMin() {
                if (this.left.isEmpty()) return e.EMPTY;
                let t = this;
                return t.left.isRed() || t.left.left.isRed() || (t = t.moveRedLeft()), t = t.copy(null, null, null, t.left.removeMin(), null), t.fixUp()
            }
            remove(t, n) {
                let r, i = this;
                if (n(t, i.key) < 0) i.left.isEmpty() || i.left.isRed() || i.left.left.isRed() || (i = i.moveRedLeft()), i = i.copy(null, null, null, i.left.remove(t, n), null);
                else {
                    if (i.left.isRed() && (i = i.rotateRight()), i.right.isEmpty() || i.right.isRed() || i.right.left.isRed() || (i = i.moveRedRight()), n(t, i.key) === 0) {
                        if (i.right.isEmpty()) return e.EMPTY;
                        r = i.right.min(), i = i.copy(r.key, r.value, null, null, i.right.removeMin())
                    }
                    i = i.copy(null, null, null, null, i.right.remove(t, n))
                }
                return i.fixUp()
            }
            isRed() {
                return this.color
            }
            fixUp() {
                let e = this;
                return e.right.isRed() && !e.left.isRed() && (e = e.rotateLeft()), e.left.isRed() && e.left.left.isRed() && (e = e.rotateRight()), e.left.isRed() && e.right.isRed() && (e = e.colorFlip()), e
            }
            moveRedLeft() {
                let e = this.colorFlip();
                return e.right.left.isRed() && (e = e.copy(null, null, null, null, e.right.rotateRight()), e = e.rotateLeft(), e = e.colorFlip()), e
            }
            moveRedRight() {
                let e = this.colorFlip();
                return e.left.left.isRed() && (e = e.rotateRight(), e = e.colorFlip()), e
            }
            rotateLeft() {
                let t = this.copy(null, null, e.RED, null, this.right.left);
                return this.right.copy(null, null, this.color, t, null)
            }
            rotateRight() {
                let t = this.copy(null, null, e.RED, this.left.right, null);
                return this.left.copy(null, null, this.color, null, t)
            }
            colorFlip() {
                let e = this.left.copy(null, null, !this.left.color, null, null),
                    t = this.right.copy(null, null, !this.right.color, null, null);
                return this.copy(null, null, !this.color, e, t)
            }
            checkMaxDepth() {
                return 2 ** this.check() <= this.size + 1
            }
            check() {
                if (this.isRed() && this.left.isRed()) throw A(43730, {
                    key: this.key,
                    value: this.value
                });
                if (this.right.isRed()) throw A(14113, {
                    key: this.key,
                    value: this.value
                });
                let e = this.left.check();
                if (e !== this.right.check()) throw A(27949);
                return e + +!this.isRed()
            }
        };
    Ko.EMPTY = null, Ko.RED = !0, Ko.BLACK = !1, Ko.EMPTY = new class {
        constructor() {
            this.size = 0
        }
        get key() {
            throw A(57766)
        }
        get value() {
            throw A(16141)
        }
        get color() {
            throw A(16727)
        }
        get left() {
            throw A(29726)
        }
        get right() {
            throw A(36894)
        }
        copy(e, t, n, r, i) {
            return this
        }
        insert(e, t, n) {
            return new Ko(e, t)
        }
        remove(e, t) {
            return this
        }
        isEmpty() {
            return !0
        }
        inorderTraversal(e) {
            return !1
        }
        reverseTraversal(e) {
            return !1
        }
        minKey() {
            return null
        }
        maxKey() {
            return null
        }
        isRed() {
            return !1
        }
        checkMaxDepth() {
            return !0
        }
        check() {
            return 0
        }
    };
    var qo = class e {
            constructor(e) {
                this.comparator = e, this.data = new Wo(this.comparator)
            }
            has(e) {
                return this.data.get(e) !== null
            }
            first() {
                return this.data.minKey()
            }
            last() {
                return this.data.maxKey()
            }
            get size() {
                return this.data.size
            }
            indexOf(e) {
                return this.data.indexOf(e)
            }
            forEach(e) {
                this.data.inorderTraversal(((t, n) => (e(t), !1)))
            }
            forEachInRange(e, t) {
                let n = this.data.getIteratorFrom(e[0]);
                for (; n.hasNext();) {
                    let r = n.getNext();
                    if (this.comparator(r.key, e[1]) >= 0) return;
                    t(r.key)
                }
            }
            forEachWhile(e, t) {
                let n;
                for (n = t === void 0 ? this.data.getIterator() : this.data.getIteratorFrom(t); n.hasNext();)
                    if (!e(n.getNext().key)) return
            }
            firstAfterOrEqual(e) {
                let t = this.data.getIteratorFrom(e);
                return t.hasNext() ? t.getNext().key : null
            }
            getIterator() {
                return new Jo(this.data.getIterator())
            }
            getIteratorFrom(e) {
                return new Jo(this.data.getIteratorFrom(e))
            }
            add(e) {
                return this.copy(this.data.remove(e).insert(e, !0))
            }
            delete(e) {
                return this.has(e) ? this.copy(this.data.remove(e)) : this
            }
            isEmpty() {
                return this.data.isEmpty()
            }
            unionWith(e) {
                let t = this;
                return t.size < e.size && (t = e, e = this), e.forEach((e => {
                    t = t.add(e)
                })), t
            }
            isEqual(t) {
                if (!(t instanceof e) || this.size !== t.size) return !1;
                let n = this.data.getIterator(),
                    r = t.data.getIterator();
                for (; n.hasNext();) {
                    let e = n.getNext().key,
                        t = r.getNext().key;
                    if (this.comparator(e, t) !== 0) return !1
                }
                return !0
            }
            toArray() {
                let e = [];
                return this.forEach((t => {
                    e.push(t)
                })), e
            }
            toString() {
                let e = [];
                return this.forEach((t => e.push(t))), `SortedSet(` + e.toString() + `)`
            }
            copy(t) {
                let n = new e(this.comparator);
                return n.data = t, n
            }
        },
        Jo = class {
            constructor(e) {
                this.iter = e
            }
            getNext() {
                return this.iter.getNext().key
            }
            hasNext() {
                return this.iter.hasNext()
            }
        },
        Yo = class e {
            constructor(e) {
                this.fields = e, e.sort(I.comparator)
            }
            static empty() {
                return new e([])
            }
            unionWith(t) {
                let n = new qo(I.comparator);
                for (let e of this.fields) n = n.add(e);
                for (let e of t) n = n.add(e);
                return new e(n.toArray())
            }
            covers(e) {
                for (let t of this.fields)
                    if (t.isPrefixOf(e)) return !0;
                return !1
            }
            isEqual(e) {
                return aa(this.fields, e.fields, ((e, t) => e.isEqual(t)))
            }
        },
        Xo = class e {
            constructor(e) {
                this.value = e
            }
            static empty() {
                return new e({
                    mapValue: {}
                })
            }
            field(e) {
                if (e.isEmpty()) return this.value;
                {
                    let t = this.value;
                    for (let n = 0; n < e.length - 1; ++n)
                        if (t = (t.mapValue.fields || {})[e.get(n)], !Ao(t)) return null;
                    return t = (t.mapValue.fields || {})[e.lastSegment()], t || null
                }
            }
            set(e, t) {
                this.getFieldsMap(e.popLast())[e.lastSegment()] = jo(t)
            }
            setAll(e) {
                let t = I.emptyPath(),
                    n = {},
                    r = [];
                e.forEach(((e, i) => {
                    if (!t.isImmediateParentOf(i)) {
                        let e = this.getFieldsMap(t);
                        this.applyChanges(e, n, r), n = {}, r = [], t = i.popLast()
                    }
                    e ? n[i.lastSegment()] = jo(e) : r.push(i.lastSegment())
                }));
                let i = this.getFieldsMap(t);
                this.applyChanges(i, n, r)
            }
            delete(e) {
                let t = this.field(e.popLast());
                Ao(t) && t.mapValue.fields && delete t.mapValue.fields[e.lastSegment()]
            }
            isEqual(e) {
                return co(this.value, e.value)
            }
            getFieldsMap(e) {
                let t = this.value;
                t.mapValue.fields || (t.mapValue = {
                    fields: {}
                });
                for (let n = 0; n < e.length; ++n) {
                    let r = t.mapValue.fields[e.get(n)];
                    Ao(r) && r.mapValue.fields || (r = {
                        mapValue: {
                            fields: {}
                        }
                    }, t.mapValue.fields[e.get(n)] = r), t = r
                }
                return t.mapValue.fields
            }
            applyChanges(e, t, n) {
                Na(t, ((t, n) => e[t] = n));
                for (let t of n) delete e[t]
            }
            clone() {
                return new e(jo(this.value))
            }
        },
        Zo = class e {
            constructor(e, t, n, r, i, a, o) {
                this.key = e, this.documentType = t, this.version = n, this.readTime = r, this.createTime = i, this.data = a, this.documentState = o
            }
            static newInvalidDocument(t) {
                return new e(t, 0, X.min(), X.min(), X.min(), Xo.empty(), 0)
            }
            static newFoundDocument(t, n, r, i) {
                return new e(t, 1, n, X.min(), r, i, 0)
            }
            static newNoDocument(t, n) {
                return new e(t, 2, n, X.min(), X.min(), Xo.empty(), 0)
            }
            static newUnknownDocument(t, n) {
                return new e(t, 3, n, X.min(), X.min(), Xo.empty(), 2)
            }
            convertToFoundDocument(e, t) {
                return !this.createTime.isEqual(X.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = t, this.documentState = 0, this
            }
            convertToNoDocument(e) {
                return this.version = e, this.documentType = 2, this.data = Xo.empty(), this.documentState = 0, this
            }
            convertToUnknownDocument(e) {
                return this.version = e, this.documentType = 3, this.data = Xo.empty(), this.documentState = 2, this
            }
            setHasCommittedMutations() {
                return this.documentState = 2, this
            }
            setHasLocalMutations() {
                return this.documentState = 1, this.version = X.min(), this
            }
            setReadTime(e) {
                return this.readTime = e, this
            }
            get hasLocalMutations() {
                return this.documentState === 1
            }
            get hasCommittedMutations() {
                return this.documentState === 2
            }
            get hasPendingWrites() {
                return this.hasLocalMutations || this.hasCommittedMutations
            }
            isValidDocument() {
                return this.documentType !== 0
            }
            isFoundDocument() {
                return this.documentType === 1
            }
            isNoDocument() {
                return this.documentType === 2
            }
            isUnknownDocument() {
                return this.documentType === 3
            }
            isEqual(t) {
                return t instanceof e && this.key.isEqual(t.key) && this.version.isEqual(t.version) && this.documentType === t.documentType && this.documentState === t.documentState && this.data.isEqual(t.data)
            }
            mutableCopy() {
                return new e(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState)
            }
            toString() {
                return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`
            }
        },
        Qo = class {
            constructor(e, t = null, n = [], r = [], i = null, a = null, o = null) {
                this.path = e, this.collectionGroup = t, this.orderBy = n, this.filters = r, this.limit = i, this.startAt = a, this.endAt = o, this.Nt = null
            }
        };

    function $o(e, t = null, n = [], r = [], i = null, a = null, o = null) {
        return new Qo(e, t, n, r, i, a, o)
    }
    var es = class {
        constructor(e, t = null, n = [], r = [], i = null, a = `F`, o = null, s = null) {
            this.path = e, this.collectionGroup = t, this.explicitOrderBy = n, this.filters = r, this.limit = i, this.limitType = a, this.startAt = o, this.endAt = s, this.St = null, this.Ct = null, this.Bt = null, this.startAt, this.endAt
        }
    };

    function ts(e) {
        return e.collectionGroup !== null
    }

    function ns(e) {
        let t = Bi(e);
        if (t.St === null) {
            t.St = [];
            let e = new Set;
            for (let n of t.explicitOrderBy) t.St.push(n), e.add(n.field.canonicalString());
            let n = t.explicitOrderBy.length > 0 ? t.explicitOrderBy[t.explicitOrderBy.length - 1].dir : `asc`;
            (function(e) {
                let t = new qo(I.comparator);
                return e.filters.forEach((e => {
                    e.getFlattenedFilters().forEach((e => {
                        e.isInequality() && (t = t.add(e.field))
                    }))
                })), t
            })(t).forEach((r => {
                e.has(r.canonicalString()) || r.isKeyField() || t.St.push(new Uo(r, n))
            })), e.has(I.keyField().canonicalString()) || t.St.push(new Uo(I.keyField(), n))
        }
        return t.St
    }

    function rs(e) {
        let t = Bi(e);
        return t.Ct ||= is(t, ns(e)), t.Ct
    }

    function is(e, t) {
        if (e.limitType === `F`) return $o(e.path, e.collectionGroup, t, e.filters, e.limit, e.startAt, e.endAt);
        {
            t = t.map((e => {
                let t = e.dir === `desc` ? `asc` : `desc`;
                return new Uo(e.field, t)
            }));
            let n = e.endAt ? new Mo(e.endAt.position, e.endAt.inclusive) : null,
                r = e.startAt ? new Mo(e.startAt.position, e.startAt.inclusive) : null;
            return $o(e.path, e.collectionGroup, t, e.filters, e.limit, n, r)
        }
    }

    function as(e, t) {
        let n = e.filters.concat([t]);
        return new es(e.path, e.collectionGroup, e.explicitOrderBy.slice(), n, e.limit, e.limitType, e.startAt, e.endAt)
    }

    function os(e, t) {
        if (e.useProto3Json) {
            if (isNaN(t)) return {
                doubleValue: `NaN`
            };
            if (t === 1 / 0) return {
                doubleValue: `Infinity`
            };
            if (t === -1 / 0) return {
                doubleValue: `-Infinity`
            }
        }
        return {
            doubleValue: ya(t) ? `-0` : t
        }
    }

    function ss(e) {
        return {
            integerValue: `` + e
        }
    }

    function cs(e, t, n) {
        return function(e) {
            return typeof e == `number` && Number.isInteger(e) && !ya(e) && e <= 2 ** 53 - 1 && e >= -(2 ** 53 - 1)
        }(t) ? ss(t) : os(e, t)
    }
    var ls = class {
            constructor() {
                this._ = void 0
            }
        },
        us = class extends ls {},
        ds = class extends ls {
            constructor(e) {
                super(), this.elements = e
            }
        },
        fs = class extends ls {
            constructor(e) {
                super(), this.elements = e
            }
        },
        ps = class extends ls {
            constructor(e, t) {
                super(), this.serializer = e, this.Qt = t
            }
        },
        ms = class extends ps {},
        hs = class extends ps {},
        gs = class extends ps {},
        _s = class {
            constructor(e, t) {
                this.field = e, this.transform = t
            }
        },
        vs = class e {
            constructor(e, t) {
                this.updateTime = e, this.exists = t
            }
            static none() {
                return new e
            }
            static exists(t) {
                return new e(void 0, t)
            }
            static updateTime(t) {
                return new e(t)
            }
            get isNone() {
                return this.updateTime === void 0 && this.exists === void 0
            }
            isEqual(e) {
                return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime)
            }
        },
        ys = class {},
        bs = class extends ys {
            constructor(e, t, n, r = []) {
                super(), this.key = e, this.value = t, this.precondition = n, this.fieldTransforms = r, this.type = 0
            }
            getFieldMask() {
                return null
            }
        },
        xs = class extends ys {
            constructor(e, t, n, r, i = []) {
                super(), this.key = e, this.data = t, this.fieldMask = n, this.precondition = r, this.fieldTransforms = i, this.type = 1
            }
            getFieldMask() {
                return this.fieldMask
            }
        },
        Ss = class extends ys {
            constructor(e, t) {
                super(), this.key = e, this.precondition = t, this.type = 2, this.fieldTransforms = []
            }
            getFieldMask() {
                return null
            }
        },
        Cs = class extends ys {
            constructor(e, t) {
                super(), this.key = e, this.precondition = t, this.type = 3, this.fieldTransforms = []
            }
            getFieldMask() {
                return null
            }
        },
        ws = {
            asc: `ASCENDING`,
            desc: `DESCENDING`
        },
        Ts = {
            "<": `LESS_THAN`,
            "<=": `LESS_THAN_OR_EQUAL`,
            ">": `GREATER_THAN`,
            ">=": `GREATER_THAN_OR_EQUAL`,
            "==": `EQUAL`,
            "!=": `NOT_EQUAL`,
            "array-contains": `ARRAY_CONTAINS`,
            in: `IN`,
            "not-in": `NOT_IN`,
            "array-contains-any": `ARRAY_CONTAINS_ANY`
        },
        Es = {
            and: `AND`,
            or: `OR`
        },
        Ds = class {
            constructor(e, t) {
                this.databaseId = e, this.useProto3Json = t
            }
        };

    function Os(e, t) {
        return e.useProto3Json ? `${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,``).replace(`Z`,``)}.${(`000000000`+t.nanoseconds).slice(-9)}Z` : {
            seconds: `` + t.seconds,
            nanos: t.nanoseconds
        }
    }

    function ks(e, t) {
        return e.useProto3Json ? t.toBase64() : t.toUint8Array()
    }

    function As(e, t) {
        return Os(e, t.toTimestamp())
    }

    function js(e) {
        return j(!!e, 49232), X.fromTimestamp(function(e) {
            let t = Fa(e);
            return new G(t.seconds, t.nanos)
        }(e))
    }

    function Ms(e, t) {
        return Ns(e, t).canonicalString()
    }

    function Ns(e, t) {
        let n = function(e) {
            return new F([`projects`, e.projectId, `databases`, e.database])
        }(e).child(`documents`);
        return t === void 0 ? n : n.child(t)
    }

    function Ps(e, t) {
        return Ms(e.databaseId, t.path)
    }

    function Fs(e, t) {
        let n = function(e) {
            let t = F.fromString(e);
            return j(Ks(t), 10190, {
                key: t.toString()
            }), t
        }(t);
        if (n.get(1) !== e.databaseId.projectId) throw new N(M.INVALID_ARGUMENT, `Tried to deserialize key from different project: ` + n.get(1) + ` vs ` + e.databaseId.projectId);
        if (n.get(3) !== e.databaseId.database) throw new N(M.INVALID_ARGUMENT, `Tried to deserialize key from different database: ` + n.get(3) + ` vs ` + e.databaseId.database);
        return new L(function(e) {
            return j(e.length > 4 && e.get(4) === `documents`, 29091, {
                key: e.toString()
            }), e.popFirst(5)
        }(n))
    }

    function Is(e, t, n) {
        return {
            name: Ps(e, t),
            fields: n.value.mapValue.fields
        }
    }

    function Ls(e, t) {
        return `found` in t ? function(e, t) {
            j(!!t.found, 43571), t.found.name, t.found.updateTime;
            let n = Fs(e, t.found.name),
                r = js(t.found.updateTime),
                i = t.found.createTime ? js(t.found.createTime) : X.min(),
                a = new Xo({
                    mapValue: {
                        fields: t.found.fields
                    }
                });
            return Zo.newFoundDocument(n, r, i, a)
        }(e, t) : `missing` in t ? function(e, t) {
            j(!!t.missing, 3894), j(!!t.readTime, 22933);
            let n = Fs(e, t.missing),
                r = js(t.readTime);
            return Zo.newNoDocument(n, r)
        }(e, t) : A(7234, {
            result: t
        })
    }

    function Rs(e, t) {
        let n;
        if (t instanceof bs) n = {
            update: Is(e, t.key, t.value)
        };
        else if (t instanceof Ss) n = {
            delete: Ps(e, t.key)
        };
        else if (t instanceof xs) n = {
            update: Is(e, t.key, t.data),
            updateMask: Gs(t.fieldMask)
        };
        else {
            if (!(t instanceof Cs)) return A(16599, {
                Ot: t.type
            });
            n = {
                verify: Ps(e, t.key)
            }
        }
        return t.fieldTransforms.length > 0 && (n.updateTransforms = t.fieldTransforms.map((e => function(e, t) {
            let n = t.transform;
            if (n instanceof us) return {
                fieldPath: t.field.canonicalString(),
                setToServerValue: `REQUEST_TIME`
            };
            if (n instanceof ds) return {
                fieldPath: t.field.canonicalString(),
                appendMissingElements: {
                    values: n.elements
                }
            };
            if (n instanceof fs) return {
                fieldPath: t.field.canonicalString(),
                removeAllFromArray: {
                    values: n.elements
                }
            };
            if (n instanceof ms) return {
                fieldPath: t.field.canonicalString(),
                increment: n.Qt
            };
            if (n instanceof hs) return {
                fieldPath: t.field.canonicalString(),
                minimum: n.Qt
            };
            if (n instanceof gs) return {
                fieldPath: t.field.canonicalString(),
                maximum: n.Qt
            };
            throw A(20930, {
                transform: t.transform
            })
        }(0, e)))), t.precondition.isNone || (n.currentDocument = function(e, t) {
            return t.updateTime === void 0 ? t.exists === void 0 ? A(27497) : {
                exists: t.exists
            } : {
                updateTime: As(e, t.updateTime)
            }
        }(e, t.precondition)), n
    }

    function zs(e, t) {
        let n = {
                structuredQuery: {}
            },
            r = t.path,
            i;
        t.collectionGroup === null ? (i = r.popLast(), n.structuredQuery.from = [{
            collectionId: r.lastSegment()
        }]) : (i = r, n.structuredQuery.from = [{
            collectionId: t.collectionGroup,
            allDescendants: !0
        }]), n.parent = function(e, t) {
            return Ms(e.databaseId, t)
        }(e, i);
        let a = function(e) {
            if (e.length !== 0) return Ws(Po.create(e, `and`))
        }(t.filters);
        a && (n.structuredQuery.where = a);
        let o = function(e) {
            if (e.length !== 0) return e.map((e => function(e) {
                return {
                    field: Us(e.field),
                    direction: Bs(e.dir)
                }
            }(e)))
        }(t.orderBy);
        o && (n.structuredQuery.orderBy = o);
        let s = function(e, t) {
            return e.useProto3Json || va(t) ? t : {
                value: t
            }
        }(e, t.limit);
        return s !== null && (n.structuredQuery.limit = s), t.startAt && (n.structuredQuery.startAt = function(e) {
            return {
                before: e.inclusive,
                values: e.position
            }
        }(t.startAt)), t.endAt && (n.structuredQuery.endAt = function(e) {
            return {
                before: !e.inclusive,
                values: e.position
            }
        }(t.endAt)), {
            Mt: n,
            parent: i
        }
    }

    function Bs(e) {
        return ws[e]
    }

    function Vs(e) {
        return Ts[e]
    }

    function Hs(e) {
        return Es[e]
    }

    function Us(e) {
        return {
            fieldPath: e.canonicalString()
        }
    }

    function Ws(e) {
        return e instanceof Y ? function(e) {
            if (e.op === `==`) {
                if (ko(e.value)) return {
                    unaryFilter: {
                        field: Us(e.field),
                        op: `IS_NAN`
                    }
                };
                if (Oo(e.value)) return {
                    unaryFilter: {
                        field: Us(e.field),
                        op: `IS_NULL`
                    }
                }
            } else if (e.op === `!=`) {
                if (ko(e.value)) return {
                    unaryFilter: {
                        field: Us(e.field),
                        op: `IS_NOT_NAN`
                    }
                };
                if (Oo(e.value)) return {
                    unaryFilter: {
                        field: Us(e.field),
                        op: `IS_NOT_NULL`
                    }
                }
            }
            return {
                fieldFilter: {
                    field: Us(e.field),
                    op: Vs(e.op),
                    value: e.value
                }
            }
        }(e) : e instanceof Po ? function(e) {
            let t = e.getFilters().map((e => Ws(e)));
            return t.length === 1 ? t[0] : {
                compositeFilter: {
                    op: Hs(e.op),
                    filters: t
                }
            }
        }(e) : A(54877, {
            filter: e
        })
    }

    function Gs(e) {
        let t = [];
        return e.fields.forEach((e => t.push(e.canonicalString()))), {
            fieldPaths: t
        }
    }

    function Ks(e) {
        return e.length >= 4 && e.get(0) === `projects` && e.get(2) === `databases`
    }

    function qs(e) {
        return !!e && typeof e._toProto == `function` && e._protoValueType === `ProtoValue`
    }

    function Js(e) {
        return new Ds(e, !0)
    }
    var Ys = class {},
        Xs = class extends Ys {
            constructor(e, t, n, r) {
                super(), this.authCredentials = e, this.appCheckCredentials = t, this.connection = n, this.serializer = r, this.qt = !1
            }
            Lt() {
                if (this.qt) throw new N(M.FAILED_PRECONDITION, `The client has already been terminated.`)
            }
            le(e, t, n, r) {
                return this.Lt(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then((([i, a]) => this.connection.le(e, Ns(t, n), r, i, a))).catch((e => {
                    throw e.name === `FirebaseError` ? (e.code === M.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e) : new N(M.UNKNOWN, e.toString())
                }))
            }
            me(e, t, n, r, i) {
                return this.Lt(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then((([a, o]) => this.connection.me(e, Ns(t, n), r, a, o, i))).catch((e => {
                    throw e.name === `FirebaseError` ? (e.code === M.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e) : new N(M.UNKNOWN, e.toString())
                }))
            }
            terminate() {
                this.qt = !0, this.connection.terminate()
            }
        };
    async function Zs(e, t) {
        let n = Bi(e),
            r = {
                writes: t.map((e => Rs(n.serializer, e)))
            };
        await n.le(`Commit`, n.serializer.databaseId, F.emptyPath(), r)
    }
    async function Qs(e, t) {
        let n = Bi(e),
            r = {
                documents: t.map((e => Ps(n.serializer, e)))
            },
            i = await n.me(`BatchGetDocuments`, n.serializer.databaseId, F.emptyPath(), r, t.length),
            a = new Map;
        i.forEach((e => {
            let t = Ls(n.serializer, e);
            a.set(t.key.toString(), t)
        }));
        let o = [];
        return t.forEach((e => {
            let t = a.get(e.toString());
            j(!!t, 55234, {
                key: e
            }), o.push(t)
        })), o
    }
    async function $s(e, t) {
        let n = Bi(e),
            {
                Mt: r,
                parent: i
            } = zs(n.serializer, rs(t));
        return (await n.me(`RunQuery`, n.serializer.databaseId, i, {
            structuredQuery: r.structuredQuery
        })).filter((e => !!e.document)).map((e => function(e, t, n) {
            let r = Fs(e, t.name),
                i = js(t.updateTime),
                a = t.createTime ? js(t.createTime) : X.min(),
                o = new Xo({
                    mapValue: {
                        fields: t.fields
                    }
                }),
                s = Zo.newFoundDocument(r, i, a, o);
            return n ? s.setHasCommittedMutations() : s
        }(n.serializer, e.document, void 0)))
    }
    var ec = `ComponentProvider`,
        tc = new Map;

    function nc(e) {
        if (e._terminated) throw new N(M.FAILED_PRECONDITION, `The client has already been terminated.`);
        if (!tc.has(e)) {
            Fi(ec, `Initializing Datastore`);
            let t = function(e) {
                    return new Aa(e)
                }(function(e, t, n, r, i) {
                    return new Yi(e, t, n, i.host, i.ssl, i.experimentalForceLongPolling, i.experimentalAutoDetectLongPolling, ha(i.experimentalLongPollingOptions), i.useFetchStreams, i.isUsingEmulator, r, i._customHeaders, i.grpcFlowControlWindow)
                }(e._databaseId, e.app.options.appId || ``, e._persistenceKey, e.app.options.apiKey, e._freezeSettings())),
                n = Js(e._databaseId),
                r = function(e, t, n, r) {
                    return new Xs(e, t, n, r)
                }(e._authCredentials, e._appCheckCredentials, t, n);
            tc.set(e, r)
        }
        return tc.get(e)
    }
    var rc = 1048576,
        ic = `firestore.googleapis.com`,
        ac = !0,
        oc = class {
            constructor(e) {
                if (e.host === void 0) {
                    if (e.ssl !== void 0) throw new N(M.INVALID_ARGUMENT, `Can't provide ssl option if host option is not set`);
                    this.host = ic, this.ssl = ac
                } else this.host = e.host, this.ssl = e.ssl ?? ac;
                if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = {
                        ...e._customHeaders
                    }), e.cacheSizeBytes === void 0) this.cacheSizeBytes = 41943040;
                else {
                    if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < rc) throw new N(M.INVALID_ARGUMENT, `cacheSizeBytes must be at least 1048576`);
                    this.cacheSizeBytes = e.cacheSizeBytes
                }
                if (function(e, t, n, r) {
                        if (!0 === t && !0 === r) throw new N(M.INVALID_ARGUMENT, `${e} and ${n} cannot be used together.`)
                    }(`experimentalForceLongPolling`, e.experimentalForceLongPolling, `experimentalAutoDetectLongPolling`, e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalAutoDetectLongPolling = this.experimentalForceLongPolling ? !1 : e.experimentalAutoDetectLongPolling === void 0 || !!e.experimentalAutoDetectLongPolling, this.experimentalLongPollingOptions = ha(e.experimentalLongPollingOptions ?? {}), function(e) {
                        if (e.timeoutSeconds !== void 0) {
                            if (isNaN(e.timeoutSeconds)) throw new N(M.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (must not be NaN)`);
                            if (e.timeoutSeconds < 5) throw new N(M.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (minimum allowed value is 5)`);
                            if (e.timeoutSeconds > 30) throw new N(M.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (maximum allowed value is 30)`)
                        }
                    }(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== void 0) {
                    if (typeof e.grpcFlowControlWindow != `number` || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e.grpcFlowControlWindow)) throw new N(M.INVALID_ARGUMENT, `grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647`);
                    this.grpcFlowControlWindow = e.grpcFlowControlWindow
                }
            }
            isEqual(e) {
                return this.host === e.host && this.ssl === e.ssl && this.credentials === e.credentials && this.cacheSizeBytes === e.cacheSizeBytes && this.experimentalForceLongPolling === e.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e.experimentalAutoDetectLongPolling && function(e, t) {
                    return e.timeoutSeconds === t.timeoutSeconds
                }(this.experimentalLongPollingOptions, e.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e.ignoreUndefinedProperties && this.useFetchStreams === e.useFetchStreams && this.grpcFlowControlWindow === e.grpcFlowControlWindow && function(e, t) {
                    if (e === t) return !0;
                    if (!e || !t) return !1;
                    let n = Object.keys(e),
                        r = Object.keys(t);
                    if (n.length !== r.length) return !1;
                    for (let r of n)
                        if (e[r] !== t[r]) return !1;
                    return !0
                }(this._customHeaders, e._customHeaders)
            }
        },
        sc = class {
            constructor(e, t, n, r) {
                this._authCredentials = e, this._appCheckCredentials = t, this._databaseId = n, this._app = r, this.type = `firestore-lite`, this._persistenceKey = `(lite)`, this._settings = new oc({}), this._settingsFrozen = !1, this._emulatorOptions = {}, this._terminateTask = `notTerminated`
            }
            get app() {
                if (!this._app) throw new N(M.FAILED_PRECONDITION, `Firestore was not initialized using the Firebase SDK. 'app' is not available`);
                return this._app
            }
            get _initialized() {
                return this._settingsFrozen
            }
            get _terminated() {
                return this._terminateTask !== `notTerminated`
            }
            _setSettings(e) {
                if (this._settingsFrozen) throw new N(M.FAILED_PRECONDITION, `Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.`);
                this._settings = new oc(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = function(e) {
                    if (!e) return new Hi;
                    switch (e.type) {
                        case `firstParty`:
                            return new Ki(e.sessionIndex || `0`, e.iamToken || null, e.authTokenFactory || null);
                        case `provider`:
                            return e.client;
                        default:
                            throw new N(M.INVALID_ARGUMENT, `makeAuthCredentialsProvider failed due to invalid credential type`)
                    }
                }(e.credentials))
            }
            _getSettings() {
                return this._settings
            }
            _getEmulatorOptions() {
                return this._emulatorOptions
            }
            _freezeSettings() {
                return this._settingsFrozen = !0, this._settings
            }
            _delete() {
                return this._terminateTask === `notTerminated` && (this._terminateTask = this._terminate()), this._terminateTask
            }
            async _restart() {
                this._terminateTask === `notTerminated` ? await this._terminate() : this._terminateTask = `notTerminated`
            }
            toJSON() {
                return {
                    app: this._app,
                    databaseId: this._databaseId,
                    settings: this._settings
                }
            }
            _terminate() {
                return function(e) {
                    let t = tc.get(e);
                    t && (Fi(ec, `Removing Datastore`), tc.delete(e), t.terminate())
                }(this), Promise.resolve()
            }
        };

    function cc(e, t) {
        let n = typeof e == `object` ? e : Ut(),
            r = typeof e == `string` ? e : t || `(default)`,
            i = zt(n, `firestore/lite`).getImmediate({
                identifier: r
            });
        if (!i._initialized) {
            let e = m(`firestore`);
            e && lc(i, ...e)
        }
        return i
    }

    function lc(e, t, n, r = {}) {
        e = ma(e, sc);
        let i = ve(t),
            a = e._getSettings(),
            o = {
                ...a,
                emulatorOptions: e._getEmulatorOptions()
            },
            s = `${t}:${n}`;
        i && ye(`https://${s}`), a.host !== ic && a.host !== s && Li(`Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.`);
        let c = {
            ...a,
            host: s,
            ssl: i,
            emulatorOptions: r
        };
        if (!de(c, o) && (e._setSettings(c), r.mockUserToken)) {
            let t, n;
            if (typeof r.mockUserToken == `string`) t = r.mockUserToken, n = k.MOCK_USER;
            else {
                t = te(r.mockUserToken, e._app?.options.projectId);
                let i = r.mockUserToken.sub || r.mockUserToken.user_id;
                if (!i) throw new N(M.INVALID_ARGUMENT, `mockUserToken must contain 'sub' or 'user_id' field!`);
                n = new k(i)
            }
            e._authCredentials = new Ui(new Vi(t, n))
        }
    }
    var uc = class e {
            constructor(e, t, n) {
                this.converter = t, this._query = n, this.type = `query`, this.firestore = e
            }
            withConverter(t) {
                return new e(this.firestore, t, this._query)
            }
        },
        Z = class e {
            constructor(e, t, n) {
                this.converter = t, this._key = n, this.type = `document`, this.firestore = e
            }
            get _path() {
                return this._key.path
            }
            get id() {
                return this._key.path.lastSegment()
            }
            get path() {
                return this._key.path.canonicalString()
            }
            get parent() {
                return new dc(this.firestore, this.converter, this._key.path.popLast())
            }
            withConverter(t) {
                return new e(this.firestore, t, this._key)
            }
            toJSON() {
                return {
                    type: e._jsonSchemaVersion,
                    referencePath: this._key.toString()
                }
            }
            static fromJSON(t, n, r) {
                if (La(n, e._jsonSchema)) return new e(t, r || null, new L(F.fromString(n.referencePath)))
            }
        };
    Z._jsonSchemaVersion = `firestore/documentReference/1.0`, Z._jsonSchema = {
        type: W(`string`, Z._jsonSchemaVersion),
        referencePath: W(`string`)
    };
    var dc = class e extends uc {
        constructor(e, t, n) {
            super(e, t, function(e) {
                return new es(e)
            }(n)), this._path = n, this.type = `collection`
        }
        get id() {
            return this._query.path.lastSegment()
        }
        get path() {
            return this._query.path.canonicalString()
        }
        get parent() {
            let e = this._path.popLast();
            return e.isEmpty() ? null : new Z(this.firestore, null, new L(e))
        }
        withConverter(t) {
            return new e(this.firestore, t, this._path)
        }
    };

    function fc(e, t, ...n) {
        if (e = y(e), la(`collection`, `path`, t), e instanceof sc) {
            let r = F.fromString(t, ...n);
            return da(r), new dc(e, null, r)
        } {
            if (!(e instanceof Z || e instanceof dc)) throw new N(M.INVALID_ARGUMENT, `Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore`);
            let r = e._path.child(F.fromString(t, ...n));
            return da(r), new dc(e.firestore, null, r)
        }
    }

    function pc(e, t, ...n) {
        if (e = y(e), arguments.length === 1 && (t = ea.newId()), la(`doc`, `path`, t), e instanceof sc) {
            let r = F.fromString(t, ...n);
            return ua(r), new Z(e, null, new L(r))
        } {
            if (!(e instanceof Z || e instanceof dc)) throw new N(M.INVALID_ARGUMENT, `Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore`);
            let r = e._path.child(F.fromString(t, ...n));
            return ua(r), new Z(e.firestore, e instanceof dc ? e.converter : null, new L(r))
        }
    }
    var mc = class e {
        constructor(e, t = 0) {
            if (this.subtype = t, !Number.isInteger(t) || t < 0 || t > 255) throw new N(M.INVALID_ARGUMENT, `The subtype for Bytes must be a value in the inclusive [0, 255] range.`);
            this._byteString = e
        }
        static fromBase64String(t, n = 0) {
            try {
                return new e(B.fromBase64String(t), n)
            } catch (e) {
                throw new N(M.INVALID_ARGUMENT, `Failed to construct data from Base64 string: ` + e)
            }
        }
        static fromUint8Array(t, n = 0) {
            return new e(B.fromUint8Array(t), n)
        }
        toBase64() {
            return this._byteString.toBase64()
        }
        toUint8Array() {
            return this._byteString.toUint8Array()
        }
        get data() {
            return this.toUint8Array()
        }
        toString() {
            return `Bytes(base64: ` + this.toBase64() + `, subtype: ` + this.subtype + `)`
        }
        isEqual(e) {
            return this.subtype === e.subtype && this._byteString.isEqual(e._byteString)
        }
        toJSON() {
            let t = {
                type: e._jsonSchemaVersion,
                bytes: this.toBase64()
            };
            return this.subtype !== 0 && (t.subtype = this.subtype), t
        }
        static fromJSON(t) {
            if (La(t, e._jsonSchema)) {
                let n = t.subtype ?? 0;
                return e.fromBase64String(t.bytes, n)
            }
        }
    };
    mc._jsonSchemaVersion = `firestore/bytes/1.0`, mc._jsonSchema = {
        type: W(`string`, mc._jsonSchemaVersion),
        bytes: W(`string`),
        subtype: {
            ...W(`number`),
            optional: !0
        }
    };
    var hc = class {
            constructor(...e) {
                for (let t = 0; t < e.length; ++t)
                    if (e[t].length === 0) throw new N(M.INVALID_ARGUMENT, `Invalid field name at argument $(i + 1). Field names must not be empty.`);
                this._internalPath = new I(e)
            }
            isEqual(e) {
                return this._internalPath.isEqual(e._internalPath)
            }
        },
        gc = class {
            constructor(e) {
                this.value = e
            }
            isEqual(e) {
                return this.value === e.value
            }
        },
        _c = class {
            constructor(e, t) {
                if (this.seconds = e, this.increment = t, !Number.isInteger(e) || e < 0 || e > 4294967295) throw Error(`BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).`);
                if (!Number.isInteger(t) || t < 0 || t > 4294967295) throw Error(`BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).`)
            }
            isEqual(e) {
                return this.seconds === e.seconds && this.increment === e.increment
            }
        },
        vc = class {
            constructor(e) {
                this.stringValue = e, this.value = H.fromString(e)
            }
            isEqual(e) {
                return !(!this.value.ot() || !e.value.ot()) || this.value.compareTo(e.value) === 0
            }
            toJSON() {
                return {
                    $t: {
                        stringValue: this.stringValue
                    }
                }
            }
        },
        yc = class {
            constructor(e) {
                this._methodName = e
            }
        },
        bc = class e {
            constructor(e, t) {
                if (!isFinite(e) || e < -90 || e > 90) throw new N(M.INVALID_ARGUMENT, `Latitude must be a number between -90 and 90, but was: ` + e);
                if (!isFinite(t) || t < -180 || t > 180) throw new N(M.INVALID_ARGUMENT, `Longitude must be a number between -180 and 180, but was: ` + t);
                this._lat = e, this._long = t
            }
            get latitude() {
                return this._lat
            }
            get longitude() {
                return this._long
            }
            isEqual(e) {
                return this._lat === e._lat && this._long === e._long
            }
            _compareTo(e) {
                return P(this._lat, e._lat) || P(this._long, e._long)
            }
            toJSON() {
                return {
                    latitude: this._lat,
                    longitude: this._long,
                    type: e._jsonSchemaVersion
                }
            }
            static fromJSON(t) {
                if (La(t, e._jsonSchema)) return new e(t.latitude, t.longitude)
            }
        };
    bc._jsonSchemaVersion = `firestore/geoPoint/1.0`, bc._jsonSchema = {
        type: W(`string`, bc._jsonSchemaVersion),
        latitude: W(`number`),
        longitude: W(`number`)
    };
    var xc = class {
            constructor(e) {
                this.value = e
            }
            isEqual(e) {
                return this.value === e.value
            }
        },
        Sc = class e {
            constructor() {
                this.type = `MaxKey`
            }
            static instance() {
                return e.MAX_KEY_VALUE_INSTANCE ||= new e, e.MAX_KEY_VALUE_INSTANCE
            }
        };
    Sc.MAX_KEY_VALUE_INSTANCE = null;
    var Cc = class e {
        constructor() {
            this.type = `MinKey`
        }
        static instance() {
            return e.MIN_KEY_VALUE_INSTANCE ||= new e, e.MIN_KEY_VALUE_INSTANCE
        }
    };
    Cc.MIN_KEY_VALUE_INSTANCE = null;
    var wc = class {
            constructor(e, t) {
                this.pattern = e, this.options = t
            }
            isEqual(e) {
                return this.pattern === e.pattern && this.options === e.options
            }
        },
        Tc = class e {
            constructor(e) {
                this._values = (e || []).map((e => e))
            }
            toArray() {
                return this._values.map((e => e))
            }
            isEqual(e) {
                return function(e, t) {
                    if (e.length !== t.length) return !1;
                    for (let n = 0; n < e.length; ++n)
                        if (e[n] !== t[n]) return !1;
                    return !0
                }(this._values, e._values)
            }
            toJSON() {
                return {
                    type: e._jsonSchemaVersion,
                    vectorValues: this._values
                }
            }
            static fromJSON(t) {
                if (La(t, e._jsonSchema)) {
                    if (Array.isArray(t.vectorValues) && t.vectorValues.every((e => typeof e == `number`))) return new e(t.vectorValues);
                    throw new N(M.INVALID_ARGUMENT, `Expected 'vectorValues' field to be a number array`)
                }
            }
        };
    Tc._jsonSchemaVersion = `firestore/vectorValue/1.0`, Tc._jsonSchema = {
        type: W(`string`, Tc._jsonSchemaVersion),
        vectorValues: W(`object`)
    };
    var Ec = /^__.*__$/,
        Dc = class {
            constructor(e, t, n) {
                this.data = e, this.fieldMask = t, this.fieldTransforms = n
            }
            toMutation(e, t) {
                return this.fieldMask === null ? new bs(e, this.data, t, this.fieldTransforms) : new xs(e, this.data, this.fieldMask, t, this.fieldTransforms)
            }
        };

    function Oc(e) {
        switch (e) {
            case 0:
            case 2:
            case 1:
                return !0;
            case 3:
            case 4:
                return !1;
            default:
                throw A(40011, {
                    dataSource: e
                })
        }
    }
    var kc = class e {
            constructor(e, t, n, r, i, a) {
                this.settings = e, this.databaseId = t, this.serializer = n, this.ignoreUndefinedProperties = r, i === void 0 && this.validatePath(), this.fieldTransforms = i || [], this.fieldMask = a || []
            }
            get path() {
                return this.settings.path
            }
            get dataSource() {
                return this.settings.dataSource
            }
            contextWith(t) {
                return new e({
                    ...this.settings,
                    ...t
                }, this.databaseId, this.serializer, this.ignoreUndefinedProperties, this.fieldTransforms, this.fieldMask)
            }
            childContextForField(e) {
                let t = this.path?.child(e),
                    n = this.contextWith({
                        path: t,
                        arrayElement: !1
                    });
                return n.validatePathSegment(e), n
            }
            childContextForFieldPath(e) {
                let t = this.path?.child(e),
                    n = this.contextWith({
                        path: t,
                        arrayElement: !1
                    });
                return n.validatePath(), n
            }
            childContextForArray(e) {
                return this.contextWith({
                    path: void 0,
                    arrayElement: !0
                })
            }
            createError(e) {
                return Uc(e, this.settings.methodName, this.settings.hasConverter || !1, this.path, this.settings.targetDoc)
            }
            contains(e) {
                return this.fieldMask.find((t => e.isPrefixOf(t))) !== void 0 || this.fieldTransforms.find((t => e.isPrefixOf(t.field))) !== void 0
            }
            validatePath() {
                if (this.path)
                    for (let e = 0; e < this.path.length; e++) this.validatePathSegment(this.path.get(e))
            }
            validatePathSegment(e) {
                if (e.length === 0) throw this.createError(`Document fields must not be empty`);
                if (Oc(this.dataSource) && Ec.test(e)) throw this.createError(`Document fields cannot begin and end with "__"`)
            }
        },
        Ac = class {
            constructor(e, t, n) {
                this.databaseId = e, this.ignoreUndefinedProperties = t, this.serializer = n || Js(e)
            }
            createContext(e, t, n, r = !1) {
                return new kc({
                    dataSource: e,
                    methodName: t,
                    targetDoc: n,
                    path: I.emptyPath(),
                    arrayElement: !1,
                    hasConverter: r
                }, this.databaseId, this.serializer, this.ignoreUndefinedProperties)
            }
        };

    function jc(e) {
        let t = e._freezeSettings(),
            n = Js(e._databaseId);
        return new Ac(e._databaseId, !!t.ignoreUndefinedProperties, n)
    }

    function Mc(e, t, n, r, i, a = {}) {
        let o = e.createContext(a.merge || a.mergeFields ? 2 : 0, t, n, i);
        zc(`Data must be an object, but it was:`, o, r);
        let s = Ic(r, o),
            c, l;
        if (a.merge) c = new Yo(o.fieldMask), l = o.fieldTransforms;
        else if (a.mergeFields) {
            let e = [];
            for (let r of a.mergeFields) {
                let i = Bc(t, r, n);
                if (!o.contains(i)) throw new N(M.INVALID_ARGUMENT, `Field '${i}' is specified in your field mask but missing from your input data.`);
                Wc(e, i) || e.push(i)
            }
            c = new Yo(e), l = o.fieldTransforms.filter((e => c.covers(e.field)))
        } else c = null, l = o.fieldTransforms;
        return new Dc(new Xo(s), c, l)
    }
    var Nc = class e extends yc {
        _toFieldTransform(e) {
            return new _s(e.path, new us)
        }
        isEqual(t) {
            return t instanceof e
        }
    };

    function Pc(e, t, n, r = !1) {
        return Fc(n, e.createContext(r ? 4 : 3, t))
    }

    function Fc(e, t, n) {
        if (Rc(e = y(e))) return zc(`Unsupported field value:`, t, e), Ic(e, t);
        if (e instanceof yc) return function(e, t) {
            if (!Oc(t.dataSource)) throw t.createError(`${e._methodName}() can only be used with update() and set()`);
            if (!t.path) throw t.createError(`${e._methodName}() is not currently supported inside arrays`);
            let n = e._toFieldTransform(t);
            n && t.fieldTransforms.push(n)
        }(e, t), null;
        if (e === void 0 && t.ignoreUndefinedProperties) return null;
        if (t.path && t.fieldMask.push(t.path), e instanceof Array) {
            if (t.settings.arrayElement && t.dataSource !== 4) throw t.createError(`Nested arrays are not supported`);
            return function(e, t) {
                let n = [],
                    r = 0;
                for (let i of e) {
                    let e = Fc(i, t.childContextForArray(r));
                    e ??= {
                        nullValue: `NULL_VALUE`
                    }, n.push(e), r++
                }
                return {
                    arrayValue: {
                        values: n
                    }
                }
            }(e, t)
        }
        return function(e, t, n) {
            if ((e = y(e)) === null) return {
                nullValue: `NULL_VALUE`
            };
            if (typeof e == `number`) return cs(t.serializer, e);
            if (typeof e == `boolean`) return {
                booleanValue: e
            };
            if (typeof e == `string`) return {
                stringValue: e
            };
            if (e instanceof Date) {
                let n = G.fromDate(e);
                return {
                    timestampValue: Os(t.serializer, n)
                }
            }
            if (e instanceof G) {
                let n = new G(e.seconds, 1e3 * Math.floor(e.nanoseconds / 1e3));
                return {
                    timestampValue: Os(t.serializer, n)
                }
            }
            if (Lc(e)) {
                let n = G.fromInstant(e),
                    r = new G(n.seconds, 1e3 * Math.floor(n.nanoseconds / 1e3));
                return {
                    timestampValue: Os(t.serializer, r)
                }
            }
            if (e instanceof bc) return {
                geoPointValue: {
                    latitude: e.latitude,
                    longitude: e.longitude
                }
            };
            if (e instanceof mc) return e.subtype === 0 ? {
                bytesValue: ks(t.serializer, e._byteString)
            } : function(e, t) {
                let n = t.toUint8Array(),
                    r = new Uint8Array(n.length + 1);
                return r[0] = t.subtype, r.set(n, 1), {
                    mapValue: {
                        fields: {
                            [ro]: {
                                bytesValue: ks(e, B.fromUint8Array(r))
                            }
                        }
                    }
                }
            }(t.serializer, e);
            if (e instanceof Z) {
                let n = t.databaseId,
                    r = e.firestore._databaseId;
                if (!r.isEqual(n)) throw t.createError(`Document reference is for database ${r.projectId}/${r.database} but should be for database ${n.projectId}/${n.database}`);
                return {
                    referenceValue: Ms(e.firestore._databaseId || t.databaseId, e._key.path)
                }
            }
            if (e instanceof Tc) return function(e, t) {
                let n = e instanceof Tc ? e.toArray() : e;
                return {
                    mapValue: {
                        fields: {
                            [Ua]: {
                                stringValue: Wa
                            },
                            [Ga]: {
                                arrayValue: {
                                    values: n.map((e => {
                                        if (typeof e != `number`) throw t.createError(`VectorValues must only contain numeric values.`);
                                        return os(t.serializer, e)
                                    }))
                                }
                            }
                        }
                    }
                }
            }(e, t);
            if (e instanceof wc) return function(e) {
                return {
                    mapValue: {
                        fields: {
                            [K]: {
                                mapValue: {
                                    fields: {
                                        [Ya]: {
                                            stringValue: e.pattern
                                        },
                                        [Xa]: {
                                            stringValue: e.options
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }(e);
            if (e instanceof gc) return function(e) {
                return {
                    mapValue: {
                        fields: {
                            [Za]: {
                                stringValue: e.value
                            }
                        }
                    }
                }
            }(e);
            if (e instanceof xc) return function(e) {
                return {
                    mapValue: {
                        fields: {
                            [Qa]: ss(e.value)
                        }
                    }
                }
            }(e);
            if (e instanceof vc) return function(e) {
                return {
                    mapValue: {
                        fields: {
                            [$a]: {
                                stringValue: e.stringValue
                            }
                        }
                    }
                }
            }(e);
            if (e instanceof _c) return function(e) {
                return {
                    mapValue: {
                        fields: {
                            [eo]: {
                                mapValue: {
                                    fields: {
                                        [to]: ss(e.seconds),
                                        [no]: ss(e.increment)
                                    }
                                }
                            }
                        }
                    }
                }
            }(e);
            if (e instanceof Cc) return function() {
                return {
                    mapValue: {
                        fields: {
                            [qa]: {
                                nullValue: `NULL_VALUE`
                            }
                        }
                    }
                }
            }();
            if (e instanceof Sc) return function() {
                return {
                    mapValue: {
                        fields: {
                            [Ja]: {
                                nullValue: `NULL_VALUE`
                            }
                        }
                    }
                }
            }();
            if (qs(e)) return e._toProto(t.serializer);
            throw t.createError(`Unsupported field value: ${pa(e)}`)
        }(e, t)
    }

    function Ic(e, t) {
        let n = {};
        return function(e) {
            for (let t in e)
                if (Object.prototype.hasOwnProperty.call(e, t)) return !1;
            return !0
        }(e) ? t.path && t.path.length > 0 && t.fieldMask.push(t.path) : Na(e, ((e, r) => {
            let i = Fc(r, t.childContextForField(e));
            i != null && (n[e] = i)
        })), {
            mapValue: {
                fields: n
            }
        }
    }

    function Lc(e) {
        if (typeof e != `object` || !e) return !1;
        if (typeof Temporal < `u` && typeof Temporal.Instant == `function` && e instanceof Temporal.Instant) return !0;
        let t = e;
        return t[Symbol.toStringTag] === `Temporal.Instant` && typeof t.ht == `bigint`
    }

    function Rc(e) {
        return !(typeof e != `object` || !e || e instanceof Array || e instanceof Date || e instanceof G || e instanceof bc || e instanceof mc || e instanceof Z || e instanceof yc || e instanceof Tc || e instanceof Cc || e instanceof Sc || e instanceof xc || e instanceof vc || e instanceof wc || e instanceof gc || e instanceof _c || Lc(e) || qs(e))
    }

    function zc(e, t, n) {
        if (!Rc(n) || !fa(n)) {
            let r = pa(n);
            throw r === `an object` ? t.createError(e + ` a custom object`) : t.createError(e + ` ` + r)
        }
    }

    function Bc(e, t, n) {
        if ((t = y(t)) instanceof hc) return t._internalPath;
        if (typeof t == `string`) return Hc(e, t);
        throw Uc(`Field path arguments must be of type string or `, e, !1, void 0, n)
    }
    var Vc = RegExp(`[~\\*/\\[\\]]`);

    function Hc(e, t, n) {
        if (t.search(Vc) >= 0) throw Uc(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`, e, !1, void 0, n);
        try {
            return new hc(...t.split(`.`))._internalPath
        } catch {
            throw Uc(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`, e, !1, void 0, n)
        }
    }

    function Uc(e, t, n, r, i) {
        let a = r && !r.isEmpty(),
            o = i !== void 0,
            s = `Function ${t}() called with invalid data`;
        n && (s += " (via `toFirestore()`)"), s += `. `;
        let c = ``;
        return (a || o) && (c += ` (found`, a && (c += ` in field ${r}`), o && (c += ` in document ${i}`), c += `)`), new N(M.INVALID_ARGUMENT, s + e + c)
    }

    function Wc(e, t) {
        return e.some((e => e.isEqual(t)))
    }
    var Gc = class {
            constructor(e, t, n, r, i) {
                this._firestore = e, this._userDataWriter = t, this._key = n, this._document = r, this._converter = i
            }
            get id() {
                return this._key.path.lastSegment()
            }
            get ref() {
                return new Z(this._firestore, this._converter, this._key)
            }
            exists() {
                return this._document !== null
            }
            data() {
                if (this._document) {
                    if (this._converter) {
                        let e = new Kc(this._firestore, this._userDataWriter, this._key, this._document, null);
                        return this._converter.fromFirestore(e)
                    }
                    return this._userDataWriter.convertValue(this._document.data.value)
                }
            }
            _fieldsProto() {
                return this._document?.data.clone().value.mapValue.fields ?? void 0
            }
            get(e) {
                if (this._document) {
                    let t = this._document.data.field(Bc(`DocumentSnapshot.get`, e));
                    if (t !== null) return this._userDataWriter.convertValue(t)
                }
            }
        },
        Kc = class extends Gc {
            data() {
                return super.data()
            }
        },
        qc = class {
            constructor(e, t) {
                this._docs = t, this.query = e
            }
            get docs() {
                return [...this._docs]
            }
            get size() {
                return this.docs.length
            }
            get empty() {
                return this.docs.length === 0
            }
            forEach(e, t) {
                this._docs.forEach(e, t)
            }
        },
        Jc = class {},
        Yc = class extends Jc {};

    function Xc(e, t, ...n) {
        let r = [];
        t instanceof Jc && r.push(t), r = r.concat(n),
            function(e) {
                let t = e.filter((e => e instanceof $c)).length,
                    n = e.filter((e => e instanceof Zc)).length;
                if (t > 1 || t > 0 && n > 0) throw new N(M.INVALID_ARGUMENT, "InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")
            }(r);
        for (let t of r) e = t._apply(e);
        return e
    }
    var Zc = class e extends Yc {
        constructor(e, t, n) {
            super(), this._field = e, this._op = t, this._value = n, this.type = `where`
        }
        static _create(t, n, r) {
            return new e(t, n, r)
        }
        _apply(e) {
            let t = this._parse(e);
            return nl(e._query, t), new uc(e.firestore, e.converter, as(e._query, t))
        }
        _parse(e) {
            let t = jc(e.firestore);
            return function(e, t, n, r, i, a, o) {
                let s;
                if (function(e, t) {
                        if (typeof e == `number` && isNaN(e) && t !== `==` && t !== `!=` && t !== `array-contains`) throw Error(`Invalid query. You can only perform '==' and '!=' comparisons on NaN.`);
                        if (e === null && t !== `==` && t !== `!=` && t !== `array-contains`) throw Error(`Invalid query. You can only perform '==' and '!=' comparisons on Null.`)
                    }(o, a), i.isKeyField()) {
                    if (a === `array-contains` || a === `array-contains-any`) throw new N(M.INVALID_ARGUMENT, `Invalid Query. You can't perform '${a}' queries on documentId().`);
                    if (a === `in` || a === `not-in`) {
                        tl(o, a);
                        let t = [];
                        for (let n of o) t.push(el(r, e, n));
                        s = {
                            arrayValue: {
                                values: t
                            }
                        }
                    } else s = el(r, e, o)
                } else a !== `in` && a !== `not-in` && a !== `array-contains-any` || tl(o, a), s = Pc(n, t, o, a === `in` || a === `not-in`);
                return Y.create(i, a, s)
            }(e._query, `where`, t, e.firestore._databaseId, this._field, this._op, this._value)
        }
    };

    function Qc(e, t, n) {
        let r = t,
            i = Bc(`where`, e);
        return Zc._create(i, r, n)
    }
    var $c = class e extends Jc {
        constructor(e, t) {
            super(), this.type = e, this._queryConstraints = t
        }
        static _create(t, n) {
            return new e(t, n)
        }
        _parse(e) {
            let t = this._queryConstraints.map((t => t._parse(e))).filter((e => e.getFilters().length > 0));
            return t.length === 1 ? t[0] : Po.create(t, this._getOperator())
        }
        _apply(e) {
            let t = this._parse(e);
            return t.getFilters().length === 0 ? e : (function(e, t) {
                let n = e,
                    r = t.getFlattenedFilters();
                for (let e of r) nl(n, e), n = as(n, e)
            }(e._query, t), new uc(e.firestore, e.converter, as(e._query, t)))
        }
        _getQueryConstraints() {
            return this._queryConstraints
        }
        _getOperator() {
            return this.type === `and` ? `and` : `or`
        }
    };

    function el(e, t, n) {
        if (typeof(n = y(n)) == `string`) {
            if (n === ``) throw new N(M.INVALID_ARGUMENT, `Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.`);
            if (!ts(t) && n.indexOf(`/`) !== -1) throw new N(M.INVALID_ARGUMENT, `Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);
            let r = t.path.child(F.fromString(n));
            if (!L.isDocumentKey(r)) throw new N(M.INVALID_ARGUMENT, `Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);
            return wo(e, new L(r))
        }
        if (n instanceof Z) return wo(e, n._key);
        throw new N(M.INVALID_ARGUMENT, `Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${pa(n)}.`)
    }

    function tl(e, t) {
        if (!Array.isArray(e) || e.length === 0) throw new N(M.INVALID_ARGUMENT, `Invalid Query. A non-empty array is required for '${t.toString()}' filters.`)
    }

    function nl(e, t) {
        let n = function(e, t) {
            for (let n of e)
                for (let e of n.getFlattenedFilters())
                    if (t.indexOf(e.op) >= 0) return e.op;
            return null
        }(e.filters, function(e) {
            switch (e) {
                case `!=`:
                    return [`!=`, `not-in`];
                case `array-contains-any`:
                case `in`:
                    return [`not-in`];
                case `not-in`:
                    return [`array-contains-any`, `in`, `not-in`, `!=`];
                default:
                    return []
            }
        }(t.op));
        if (n !== null) throw n === t.op ? new N(M.INVALID_ARGUMENT, `Invalid query. You cannot use more than one '${t.op.toString()}' filter.`) : new N(M.INVALID_ARGUMENT, `Invalid query. You cannot use '${t.op.toString()}' filters with '${n.toString()}' filters.`)
    }
    var rl = class {
        convertValue(e, t = `none`) {
            switch (so(e)) {
                case 0:
                    return null;
                case 2:
                    return e.booleanValue;
                case 3:
                    if (`mapValue` in e) {
                        if (Eo(e)) return this.convertToInt32Value(e.mapValue);
                        if (To(e)) return this.convertToDecimal128Value(e.mapValue)
                    }
                    return U(e.integerValue || e.doubleValue);
                case 4:
                    return this.convertTimestamp(e.timestampValue);
                case 6:
                    return this.convertServerTimestamp(e, t);
                case 7:
                    return e.stringValue;
                case 8:
                    return `bytesValue` in e ? this.convertBytes(Ia(e.bytesValue)) : this.convertToBytesWithSubtype(e.mapValue);
                case 9:
                    return this.convertReference(e.referenceValue);
                case 11:
                    return this.convertGeoPoint(e.geoPointValue);
                case 13:
                    return this.convertArray(e.arrayValue, t);
                case 15:
                    return this.convertObject(e.mapValue, t);
                case 14:
                    return this.convertVectorValue(e.mapValue);
                case 12:
                    return this.convertToRegexValue(e.mapValue);
                case 10:
                    return this.convertToBsonObjectId(e.mapValue);
                case 5:
                    return this.convertToBsonTimestamp(e.mapValue);
                case 16:
                    return Sc.instance();
                case 1:
                    return Cc.instance();
                default:
                    throw A(62114, {
                        value: e
                    })
            }
        }
        convertObject(e, t) {
            return this.convertObjectMap(e.fields, t)
        }
        convertObjectMap(e, t = `none`) {
            let n = {};
            return Na(e, ((e, r) => {
                n[e] = this.convertValue(r, t)
            })), n
        }
        convertVectorValue(e) {
            let t = e.fields?.[Ga].arrayValue?.values?.map((e => U(e.doubleValue)));
            return new Tc(t)
        }
        convertToBsonObjectId(e) {
            return new gc(e.fields?.[Za]?.stringValue ?? ``)
        }
        convertToBytesWithSubtype(e) {
            let t = e.fields?.[ro]?.bytesValue;
            if (!t) throw Error(`Received incorrect bytesValue for Bytes with subtype`);
            let n = Ia(t).toUint8Array();
            if (n.length === 0) throw Error(`Received empty bytesValue for Bytes with subtype`);
            let r = n[0],
                i = n.slice(1);
            return new mc(B.fromUint8Array(i), r)
        }
        convertToBsonTimestamp(e) {
            let t = e.fields?.[eo];
            return new _c(Number(t?.mapValue?.fields?.[to]?.integerValue), Number(t?.mapValue?.fields?.[no]?.integerValue))
        }
        convertToRegexValue(e) {
            return new wc(e.fields?.[K]?.mapValue?.fields?.[Ya]?.stringValue ?? ``, e.fields?.[K]?.mapValue?.fields?.[Xa]?.stringValue ?? ``)
        }
        convertToInt32Value(e) {
            return new xc(Number(e.fields?.[Qa]?.integerValue))
        }
        convertToDecimal128Value(e) {
            return new vc(e.fields?.[$a]?.stringValue ?? ``)
        }
        convertGeoPoint(e) {
            return new bc(U(e.latitude), U(e.longitude))
        }
        convertArray(e, t) {
            return (e.values || []).map((e => this.convertValue(e, t)))
        }
        convertServerTimestamp(e, t) {
            switch (t) {
                case `previous`:
                    let n = Va(e);
                    return n == null ? null : this.convertValue(n, t);
                case `estimate`:
                    return this.convertTimestamp(Ha(e));
                default:
                    return null
            }
        }
        convertTimestamp(e) {
            let t = Fa(e);
            return new G(t.seconds, t.nanos)
        }
        convertDocumentKey(e, t) {
            let n = F.fromString(e);
            j(Ks(n), 9688, {
                name: e
            });
            let r = new Zi(n.get(1), n.get(3)),
                i = new L(n.popFirst(5));
            return r.isEqual(t) || Ii(`A document reference to ${i} refers to a different database (${r.projectId}/${r.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`), i
        }
    };

    function il(e, t, n) {
        let r;
        return r = e ? n && (n.merge || n.mergeFields) ? e.toFirestore(t, n) : e.toFirestore(t) : t, r
    }
    var al = class extends rl {
        constructor(e) {
            super(), this.firestore = e
        }
        convertBytes(e) {
            return new mc(e)
        }
        convertReference(e) {
            let t = this.convertDocumentKey(e, this.firestore._databaseId);
            return new Z(this.firestore, null, t)
        }
    };

    function ol(e) {
        let t = nc((e = ma(e, Z)).firestore),
            n = new al(e.firestore);
        return Qs(t, [e._key]).then((t => {
            j(t.length === 1, 15618);
            let r = t[0];
            return new Gc(e.firestore, n, e._key, r.isFoundDocument() ? r : null, e.converter)
        }))
    }

    function sl(e) {
        (function(e) {
            if (e.limitType === `L` && e.explicitOrderBy.length === 0) throw new N(M.UNIMPLEMENTED, `limitToLast() queries require specifying at least one orderBy() clause`)
        })((e = ma(e, uc))._query);
        let t = nc(e.firestore),
            n = new al(e.firestore);
        return $s(t, e._query).then((t => {
            let r = t.map((t => new Kc(e.firestore, n, t.key, t, e.converter)));
            return e._query.limitType === `L` && r.reverse(), new qc(e, r)
        }))
    }

    function cl(e, t, n) {
        let r = il((e = ma(e, Z)).converter, t, n),
            i = Mc(jc(e.firestore), `setDoc`, e._key, r, e.converter !== null, n);
        return Zs(nc(e.firestore), [i.toMutation(e._key, vs.none())])
    }

    function ll(e, t) {
        let n = pc(e = ma(e, dc)),
            r = il(e.converter, t),
            i = Mc(jc(e.firestore), `addDoc`, n._key, r, n.converter !== null, {});
        return Zs(nc(e.firestore), [i.toMutation(n._key, vs.exists(!1))]).then((() => n))
    }

    function ul() {
        return new Nc(`serverTimestamp`)
    }
    var dl = `4.20.0`;
    (function() {
        Ni(`${Vt}_lite`), Rt(new be(`firestore/lite`, ((e, {
            instanceIdentifier: t,
            options: n
        }) => {
            let r = e.getProvider(`app`).getImmediate(),
                i = new sc(new Wi(e.getProvider(`auth-internal`)), new Ji(r, e.getProvider(`app-check-internal`)), Qi(r, t), r);
            return n && i._setSettings(n), i
        }), `PUBLIC`).setMultipleInstances(!0)), T(`firestore-lite`, dl, ``), T(`firestore-lite`, dl, `esm2020`)
    })();
    var fl = `type.googleapis.com/google.protobuf.Int64Value`,
        pl = `type.googleapis.com/google.protobuf.UInt64Value`;

    function ml(e, t) {
        let n = {};
        for (let r in e) e.hasOwnProperty(r) && (n[r] = t(e[r]));
        return n
    }

    function hl(e) {
        if (e == null) return null;
        if (e instanceof Number && (e = e.valueOf()), typeof e == `number` && isFinite(e) || e === !0 || e === !1 || Object.prototype.toString.call(e) === `[object String]`) return e;
        if (e instanceof Date) return e.toISOString();
        if (Array.isArray(e)) return e.map(e => hl(e));
        if (typeof e == `function` || typeof e == `object`) return ml(e, e => hl(e));
        throw Error(`Data cannot be encoded in JSON: ` + e)
    }

    function gl(e) {
        if (e == null) return e;
        if (e[`@type`]) switch (e[`@type`]) {
            case fl:
            case pl: {
                let t = Number(e.value);
                if (isNaN(t)) throw Error(`Data cannot be decoded from JSON: ` + e);
                return t
            }
            default:
                throw Error(`Data cannot be decoded from JSON: ` + e)
        }
        return Array.isArray(e) ? e.map(e => gl(e)) : typeof e == `function` || typeof e == `object` ? ml(e, e => gl(e)) : e
    }
    var _l = `functions`,
        vl = {
            OK: `ok`,
            CANCELLED: `cancelled`,
            UNKNOWN: `unknown`,
            INVALID_ARGUMENT: `invalid-argument`,
            DEADLINE_EXCEEDED: `deadline-exceeded`,
            NOT_FOUND: `not-found`,
            ALREADY_EXISTS: `already-exists`,
            PERMISSION_DENIED: `permission-denied`,
            UNAUTHENTICATED: `unauthenticated`,
            RESOURCE_EXHAUSTED: `resource-exhausted`,
            FAILED_PRECONDITION: `failed-precondition`,
            ABORTED: `aborted`,
            OUT_OF_RANGE: `out-of-range`,
            UNIMPLEMENTED: `unimplemented`,
            INTERNAL: `internal`,
            UNAVAILABLE: `unavailable`,
            DATA_LOSS: `data-loss`
        },
        Q = class e extends v {
            constructor(t, n, r, i) {
                super(`${_l}/${t}`, n || ``, i == null ? void 0 : {
                    url: i
                }), this.details = r, Object.setPrototypeOf(this, e.prototype)
            }
        };

    function yl(e) {
        if (e >= 200 && e < 300) return `ok`;
        switch (e) {
            case 0:
                return `internal`;
            case 400:
                return `invalid-argument`;
            case 401:
                return `unauthenticated`;
            case 403:
                return `permission-denied`;
            case 404:
                return `not-found`;
            case 409:
                return `aborted`;
            case 429:
                return `resource-exhausted`;
            case 499:
                return `cancelled`;
            case 500:
                return `internal`;
            case 501:
                return `unimplemented`;
            case 503:
                return `unavailable`;
            case 504:
                return `deadline-exceeded`
        }
        return `unknown`
    }

    function bl(e, t, n) {
        let r = yl(e),
            i = r,
            a;
        try {
            let o = t && t.error;
            if (o) {
                let t = o.status;
                if (typeof t == `string`) {
                    if (!vl[t]) return new Q(`internal`, `Unknown backend error status: ${t} [${e}]`, void 0, n);
                    r = vl[t], i = `Backend error status: ${t}`
                }
                let s = o.message;
                typeof s == `string` && (i = s), a = o.details, a !== void 0 && (a = gl(a))
            }
        } catch {}
        return r === `ok` ? null : new Q(r, `${i} [${e}]`, a, n)
    }
    var xl = class {
            constructor(e, t, n, r) {
                this.app = e, this.auth = null, this.messaging = null, this.appCheck = null, this.serverAppAppCheckToken = null, C(e) && e.settings.appCheckToken && (this.serverAppAppCheckToken = e.settings.appCheckToken), this.auth = t.getImmediate({
                    optional: !0
                }), this.messaging = n.getImmediate({
                    optional: !0
                }), this.auth || t.get().then(e => this.auth = e, () => {}), this.messaging || n.get().then(e => this.messaging = e, () => {}), this.appCheck || r?.get().then(e => this.appCheck = e, () => {})
            }
            async getAuthToken() {
                if (this.auth) try {
                    return (await this.auth.getToken())?.accessToken
                } catch {
                    return
                }
            }
            async getMessagingToken() {
                if (this.messaging && `Notification` in self && Notification.permission === `granted`) try {
                    return await this.messaging.getToken()
                } catch {
                    return
                }
            }
            async getAppCheckToken(e) {
                if (this.serverAppAppCheckToken) return this.serverAppAppCheckToken;
                if (this.appCheck) {
                    let t = e ? await this.appCheck.getLimitedUseToken() : await this.appCheck.getToken();
                    return t.error ? null : t.token
                }
                return null
            }
            async getContext(e) {
                return {
                    authToken: await this.getAuthToken(),
                    messagingToken: await this.getMessagingToken(),
                    appCheckToken: await this.getAppCheckToken(e)
                }
            }
        },
        Sl = `us-central1`,
        Cl = /^data: (.*?)(?:\n|$)/;

    function wl(e) {
        let t = null;
        return {
            promise: new Promise((n, r) => {
                t = setTimeout(() => {
                    r(new Q(`deadline-exceeded`, `deadline-exceeded`))
                }, e)
            }),
            cancel: () => {
                t && clearTimeout(t)
            }
        }
    }
    var Tl = class {
        constructor(e, t, n, r, i = Sl, a = (...e) => fetch(...e)) {
            this.app = e, this.fetchImpl = a, this.emulatorOrigin = null, this.contextProvider = new xl(e, t, n, r), this.cancelAllRequests = new Promise(e => {
                this.deleteService = () => Promise.resolve(e())
            });
            try {
                let e = new URL(i);
                this.customDomain = e.origin + (e.pathname === `/` ? `` : e.pathname), this.region = Sl
            } catch {
                this.customDomain = null, this.region = i
            }
        }
        _delete() {
            return this.deleteService()
        }
        _url(e) {
            let t = this.app.options.projectId;
            return this.emulatorOrigin === null ? this.customDomain === null ? `https://${this.region}-${t}.cloudfunctions.net/${e}` : `${this.customDomain}/${e}` : `${this.emulatorOrigin}/${t}/${this.region}/${e}`
        }
    };

    function El(e, t, n) {
        let r = ve(t);
        e.emulatorOrigin = `http${r?`s`:``}://${t}:${n}`, r && ye(e.emulatorOrigin + `/backends`)
    }

    function Dl(e, t, n) {
        let r = r => jl(e, t, r, n || {});
        return r.stream = (n, r) => Nl(e, t, n, r), r
    }

    function Ol(e) {
        return e.emulatorOrigin && ve(e.emulatorOrigin) ? `include` : void 0
    }
    async function kl(e, t, n, r, i) {
        n[`Content-Type`] = `application/json`;
        let a;
        try {
            a = await r(e, {
                method: `POST`,
                body: JSON.stringify(t),
                headers: n,
                credentials: Ol(i)
            })
        } catch {
            return {
                status: 0,
                json: null
            }
        }
        let o = null;
        try {
            o = await a.json()
        } catch {}
        return {
            status: a.status,
            json: o
        }
    }
    async function Al(e, t) {
        let n = {},
            r = await e.contextProvider.getContext(t.limitedUseAppCheckTokens);
        return r.authToken && (n.Authorization = `Bearer ` + r.authToken), r.messagingToken && (n[`Firebase-Instance-ID-Token`] = r.messagingToken), r.appCheckToken !== null && (n[`X-Firebase-AppCheck`] = r.appCheckToken), n
    }

    function jl(e, t, n, r) {
        return Ml(e, e._url(t), n, r)
    }
    async function Ml(e, t, n, r) {
        n = hl(n);
        let i = {
                data: n
            },
            a = await Al(e, r),
            o = wl(r.timeout || 7e4),
            s = await Promise.race([kl(t, i, a, e.fetchImpl, e), o.promise, e.cancelAllRequests]);
        if (o.cancel(), !s) throw new Q(`cancelled`, `Firebase Functions instance was deleted.`);
        let c = bl(s.status, s.json, t);
        if (c) throw c;
        if (!s.json) throw new Q(`internal`, `Response is not valid JSON object.`, void 0, t);
        let l = s.json.data;
        if (l === void 0 && (l = s.json.result), l === void 0) throw new Q(`internal`, `Response is missing data field.`, void 0, t);
        return {
            data: gl(l)
        }
    }

    function Nl(e, t, n, r) {
        return Pl(e, e._url(t), n, r || {})
    }
    async function Pl(e, t, n, r) {
        n = hl(n);
        let i = {
                data: n
            },
            a = await Al(e, r);
        a[`Content-Type`] = `application/json`, a.Accept = `text/event-stream`;
        let o;
        try {
            o = await e.fetchImpl(t, {
                method: `POST`,
                body: JSON.stringify(i),
                headers: a,
                signal: r?.signal,
                credentials: Ol(e)
            })
        } catch (e) {
            if (e instanceof Error && e.name === `AbortError`) {
                let e = new Q(`cancelled`, `Request was cancelled.`);
                return {
                    data: Promise.reject(e),
                    stream: {
                        [Symbol.asyncIterator]() {
                            return {
                                next() {
                                    return Promise.reject(e)
                                }
                            }
                        }
                    }
                }
            }
            let n = bl(0, null, t);
            return {
                data: Promise.reject(n),
                stream: {
                    [Symbol.asyncIterator]() {
                        return {
                            next() {
                                return Promise.reject(n)
                            }
                        }
                    }
                }
            }
        }
        let s, c, l = new Promise((e, t) => {
            s = e, c = t
        });
        r?.signal?.addEventListener(`abort`, () => {
            let e = new Q(`cancelled`, `Request was cancelled.`);
            c(e)
        });
        let u = Fl(o.body.getReader(), s, c, r?.signal, t);
        return {
            stream: {
                [Symbol.asyncIterator]() {
                    let e = u.getReader();
                    return {
                        async next() {
                            let {
                                value: t,
                                done: n
                            } = await e.read();
                            return {
                                value: t,
                                done: n
                            }
                        },
                        async return () {
                            return await e.cancel(), {
                                done: !0,
                                value: void 0
                            }
                        }
                    }
                }
            },
            data: l
        }
    }

    function Fl(e, t, n, r, i) {
        let a = (e, r) => {
                let a = e.match(Cl);
                if (!a) return;
                let o = a[1];
                try {
                    let e = JSON.parse(o);
                    if (`result` in e) {
                        t(gl(e.result));
                        return
                    }
                    if (`message` in e) {
                        r.enqueue(gl(e.message));
                        return
                    }
                    if (`error` in e) {
                        let t = bl(0, e, i);
                        r.error(t), n(t);
                        return
                    }
                } catch (e) {
                    if (e instanceof Q) {
                        r.error(e), n(e);
                        return
                    }
                }
            },
            o = new TextDecoder;
        return new ReadableStream({
            start(t) {
                let s = ``;
                return c();
                async function c() {
                    if (r?.aborted) {
                        let e = new Q(`cancelled`, `Request was cancelled`);
                        return t.error(e), n(e), Promise.resolve()
                    }
                    try {
                        let {
                            value: i,
                            done: l
                        } = await e.read();
                        if (l) {
                            s.trim() && a(s.trim(), t), t.close();
                            return
                        }
                        if (r?.aborted) {
                            let r = new Q(`cancelled`, `Request was cancelled`);
                            t.error(r), n(r), await e.cancel();
                            return
                        }
                        s += o.decode(i, {
                            stream: !0
                        });
                        let u = s.split(`
`);
                        s = u.pop() || ``;
                        for (let e of u) e.trim() && a(e.trim(), t);
                        return c()
                    } catch (e) {
                        let r = e instanceof Q ? e : bl(0, null, i);
                        t.error(r), n(r)
                    }
                }
            },
            cancel() {
                return e.cancel()
            }
        })
    }
    var Il = `@firebase/functions`,
        Ll = `0.14.0`,
        Rl = `auth-internal`,
        zl = `app-check-internal`,
        Bl = `messaging-internal`;

    function Vl(e) {
        Rt(new be(_l, (e, {
            instanceIdentifier: t
        }) => new Tl(e.getProvider(`app`).getImmediate(), e.getProvider(Rl), e.getProvider(Bl), e.getProvider(zl), t), `PUBLIC`).setMultipleInstances(!0)), T(Il, Ll, e), T(Il, Ll, `esm2020`)
    }

    function Hl(e = Ut(), t = Sl) {
        let n = zt(y(e), _l).getImmediate({
                identifier: t
            }),
            r = m(`functions`);
        return r && Ul(n, ...r), n
    }

    function Ul(e, t, n) {
        El(y(e), t, n)
    }

    function Wl(e, t, n) {
        return Dl(y(e), t, n)
    }
    Vl();
    var Gl = {
            apiKey: `AIzaSyARSKc4Rrq0VHPA-qx7XNh4g5wjyf_zFwY`,
            authDomain: `fumufumu-extension.firebaseapp.com`,
            projectId: `fumufumu-extension`,
            storageBucket: `fumufumu-extension.appspot.com`,
            messagingSenderId: `1013715547199`,
            appId: `1:1013715547199:web:83d39e91224f2a410c748a`,
            measurementId: `G-K71KP04ZXS`
        },
        Kl = `https://fmfm-oauth2.chrome-ex.workers.dev`,
        ql = `token`;
    async function Jl(e) {
        try {
            let t = await fetch(`https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(e)}`);
            if (!t.ok) return !1;
            let n = await t.json();
            return !!n.aud && n.aud === `1013715547199-fghihjntobbrplmv4r4efbu825q2akf8.apps.googleusercontent.com`
        } catch {
            return !1
        }
    }
    var Yl = ``;
    async function Xl(e) {
        try {
            let t = await fetch(e);
            return Yl = `http_${t.status}`, t.status >= 500 ? void 0 : await t.json().catch(() => ({})) ?? {}
        } catch (e) {
            Yl = `network: ${e instanceof Error?e.message:String(e)}`;
            return
        }
    }
    var Zl = (e, t, n) => ({
        ok: !1,
        token: ``,
        fail: {
            stage: e,
            detail: t.slice(0, 80),
            ms: Date.now() - n
        }
    });

    function Ql(e) {
        return Xl(`${Kl}/access_token?refresh_token=${encodeURIComponent(e)}&id=${chrome.runtime.id}`)
    }

    function $l(e) {
        return Xl(`${Kl}/access_token?code=${encodeURIComponent(e)}&id=${chrome.runtime.id}`)
    }
    async function eu() {
        let e = Date.now(),
            t = await Xl(`${Kl}/auth_url?id=${chrome.runtime.id}&interactive=true`);
        if (!t?.auth_url) return Zl(`auth_url`, Yl, e);
        e = Date.now();
        let n;
        try {
            n = await chrome.identity.launchWebAuthFlow({
                url: t.auth_url,
                interactive: !0
            })
        } catch (t) {
            return console.log(t), Zl(`flow`, t instanceof Error ? t.message : String(t), e)
        }
        let r = n ? new URL(n).searchParams : null,
            i = r?.get(`code`);
        if (!i) return Zl(`no_code`, r?.get(`error`) ?? (n ? `no_code_param` : `empty_response`), e);
        e = Date.now();
        let a = await $l(i);
        return a?.access_token ? (await chrome.storage.sync.set({
            [ql]: a
        }), {
            ok: !0,
            token: a.access_token
        }) : Zl(`exchange`, a === void 0 ? Yl : `${Yl} ${String(a.error??``)}`.trim(), e)
    }
    async function tu(e) {
        let t = (await chrome.storage.sync.get(ql))[ql];
        if (t) {
            let {
                access_token: e,
                refresh_token: n
            } = t;
            if (await Jl(e)) return {
                ok: !0,
                token: e
            };
            let r = Date.now(),
                i = await Ql(n);
            return i === void 0 ? Zl(`refresh_network`, Yl, r) : i.access_token ? (await chrome.storage.sync.set({
                [ql]: {
                    access_token: i.access_token,
                    refresh_token: n
                }
            }), {
                ok: !0,
                token: i.access_token
            }) : (await chrome.storage.sync.remove(ql), eu())
        }
        return e ? eu() : {
            ok: !0,
            token: ``
        }
    }
    async function nu() {
        let e = (await chrome.storage.sync.get(ql))[ql];
        await chrome.identity.clearAllCachedAuthTokens(), await chrome.storage.sync.remove(ql), e?.access_token && fetch(`https://accounts.google.com/o/oauth2/revoke?token=${encodeURIComponent(e.access_token)}`).catch(() => {})
    }

    function ru(e) {
        if (e == null) return;
        if (typeof e == `number`) return e < 0xe8d4a51000 ? e * 1e3 : e;
        if (e instanceof Date) return e.getTime();
        let t = e;
        if (typeof t.toMillis == `function`) return t.toMillis();
        if (typeof t.seconds == `number`) return t.seconds * 1e3
    }

    function iu(e) {
        if (e.length === 0) return {
            active: !1,
            cancelAtPeriodEnd: !1,
            trial: !1
        };
        let t = e => !!e.cancel_at_period_end || ru(e.cancel_at) != null,
            n = e.some(e => e.status === `trialing`),
            r = e.some(e => e.status === `past_due`) && !e.some(e => e.status === `active` || e.status === `trialing`) ? {
                pastDue: !0
            } : {};
        if (e.some(e => !t(e))) return {
            active: !0,
            cancelAtPeriodEnd: !1,
            trial: n,
            ...r
        };
        let i = e.map(e => ru(e.cancel_at) ?? ru(e.current_period_end)).filter(e => e != null);
        return {
            active: !0,
            cancelAtPeriodEnd: !0,
            periodEnd: i.length ? Math.max(...i) : void 0,
            trial: n,
            ...r
        }
    }
    var au = `install.update.popup_open.popup_click.guide_view.coach_step.tour_complete.panel_view.tokare_help_view.login_click.login_success.login_fail.logout.run_start.run_stop.setting_open.setting_save.warning.free_limit_reached.upsell_view.checkout_click.checkout_open.checkout_error.portal_open.purchase_welcome_view.bonus_box_open.bonus_note_click.plan_change.account_menu_open`.split(`.`),
        ou = 12,
        su = 80;

    function cu(e) {
        if (!e) return;
        let t = {};
        for (let [n, r] of Object.entries(e).slice(0, ou)) r !== void 0 && (typeof r == `string` ? t[n.slice(0, 32)] = r.slice(0, su) : typeof r == `number` ? t[n.slice(0, 32)] = Number.isFinite(r) ? Math.round(r * 100) / 100 : null : (typeof r == `boolean` || r === null) && (t[n.slice(0, 32)] = r));
        return Object.keys(t).length ? t : void 0
    }

    function lu(e, t, n, r = Date.now()) {
        let i = {
            n: e,
            t: r
        };
        n && (i.a = n);
        let a = cu(t);
        return a && (i.p = a), i
    }
    var uu = `fmfmAnalyticsQueue`,
        du = `fmfmInstallId`,
        fu = `fmfmAnalyticsPlan`,
        pu = `fmfmAnalyticsLastFlush`,
        mu = 20,
        hu = 6e4,
        gu = 2e4,
        _u, vu = 3456e7;
    async function yu() {
        let e = (await chrome.storage.local.get(du))[du];
        return e || (e = crypto.randomUUID(), await chrome.storage.local.set({
            [du]: e
        })), e
    }
    async function bu() {
        return (await chrome.storage.local.get(`fmfmAnalyticsPlan`)).fmfmAnalyticsPlan ?? `guest`
    }
    async function xu(e) {
        let t = await bu();
        t !== e && (await chrome.storage.local.set({
            [fu]: e
        }), t !== `guest` && e !== `guest` && await wu(lu(`plan_change`, {
            from: t,
            to: e
        })))
    }
    var Su = Promise.resolve();

    function Cu(e) {
        let t = Su.then(e, e);
        return Su = t.catch(() => {}), t
    }

    function wu(e) {
        return Cu(async () => {
            let t = await chrome.storage.local.get([uu, pu]),
                n = (t.fmfmAnalyticsQueue ?? []).concat(e).slice(-500);
            await chrome.storage.local.set({
                [uu]: n
            });
            let r = t[pu] ?? 0;
            n.length >= mu || Date.now() - r > hu ? await ku().catch(() => {}) : Tu()
        })
    }

    function Tu() {
        _u === void 0 && (_u = setTimeout(() => {
            _u = void 0, Du()
        }, gu))
    }

    function Eu(e, t, n) {
        return wu(lu(e, t, n)).catch(() => {})
    }

    function Du() {
        return Cu(ku).catch(() => {})
    }

    function Ou(e) {
        return new Date(e + 324e5).toISOString().slice(0, 10)
    }
    async function ku() {
        _u !== void 0 && (clearTimeout(_u), _u = void 0);
        let e = (await chrome.storage.local.get(`fmfmAnalyticsQueue`)).fmfmAnalyticsQueue ?? [];
        if (e.length === 0) return;
        let [t, n, r] = await Promise.all([yu(), bu(), Fu().catch(() => null)]), i = chrome.runtime.getManifest().version, a = 0;
        try {
            for (; a < e.length;) {
                let o = e.slice(a, a + 50);
                await ll(fc($, `fmfm_events`), {
                    iid: t,
                    uid: r?.uid ?? null,
                    v: i,
                    plan: n,
                    day: Ou(o[0].t),
                    createdAt: ul(),
                    expireAt: G.fromMillis(Date.now() + vu),
                    events: o
                }), a += o.length
            }
        } finally {
            await chrome.storage.local.set({
                [uu]: e.slice(a),
                [pu]: Date.now()
            })
        }
    }

    function Au(e) {
        return e ? e.isVIP ? e.isCancancelAtPeriodEnd ? `canceled` : e.isTrial ? `trial` : `vip` : `free` : `guest`
    }
    var ju = Ht(Gl),
        Mu = Oi(ju),
        $ = cc(ju),
        Nu = Hl(ju, `asia-northeast1`),
        Pu = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbADKB5OER8mK9MCrkCBFJeXc2pZCGucLNxA&usqp=CAU`;
    async function Fu() {
        return await Mu.authStateReady(), Mu.currentUser
    }
    async function Iu(e) {
        return (await sl(Xc(fc($, `/customers/${e}/subscriptions`), Qc(`status`, `in`, [`trialing`, `active`, `past_due`]), Qc(`current_period_end`, `>`, new Date)))).docs.map(e => e.data())
    }
    async function Lu(e) {
        let t = await ol(pc($, `customers`, e, `setting`, `godmode`));
        return t.exists() ? t.data()?.isGod ?? !1 : !1
    }
    async function Ru(e) {
        let {
            firstLoginFlag: t
        } = await chrome.storage.local.get(`firstLoginFlag`);
        t || (await cl(pc($, `customers`, e, `setting`, `godmode`), {
            message: new Date().toISOString()
        }, {
            merge: !0
        }), await chrome.storage.local.set({
            firstLoginFlag: !0
        }))
    }
    async function zu(e) {
        let t = iu(await Iu(e.uid));
        return {
            nickName: e.displayName ?? `Anonymous`,
            userId: e.uid ?? ``,
            profileImage: e.photoURL ?? Pu,
            email: e.email ?? ``,
            isVIP: t.active || await Lu(e.uid),
            isCancancelAtPeriodEnd: t.cancelAtPeriodEnd,
            periodEnd: t.periodEnd,
            isTrial: t.trial,
            isPastDue: !!t.pastDue
        }
    }
    async function Bu(e) {
        let {
            token: t,
            fail: n
        } = await tu(e);
        if (!t) return (e || n) && await Eu(`login_fail`, {
            reason: n?.stage ?? `no_token`,
            detail: n?.detail ?? ``,
            ms: n?.ms ?? 0,
            interactive: e
        }), {
            ok: !1,
            user: null
        };
        try {
            let {
                user: n
            } = await qr(Mu, zr.credential(null, t));
            await Ru(n.uid);
            let r = await zu(n),
                i = (await chrome.storage.local.get(fu))[fu];
            return (e || !i || i === `guest`) && await Eu(`login_success`, {
                interactive: e,
                plan: Au(r)
            }), await xu(Au(r)), {
                ok: !0,
                user: r
            }
        } catch (t) {
            if (console.log(t), e) {
                let n = t?.code;
                await Eu(`login_fail`, {
                    reason: `firebase`,
                    detail: String(n ?? t).slice(0, 80),
                    interactive: e
                })
            }
            return await Hu(), {
                ok: !1,
                user: null,
                error: String(t)
            }
        }
    }
    async function Vu() {
        let e = await Fu();
        if (!e) return Bu(!1);
        let t = await zu(e);
        return await xu(Au(t)), {
            ok: !0,
            user: t
        }
    }
    async function Hu() {
        await xu(`guest`), await nu(), await Jr(Mu).catch(() => {})
    }
    async function Uu(e) {
        let t = await Fu();
        t && await ll(fc($, `customers`, t.uid, `fmfmResult`), e)
    }
    async function Wu(e, t) {
        let n = await Fu();
        n && await cl(pc($, `customers`, n.uid, `setting`, `${t}`), e)
    }
    async function Gu() {
        let e = await Fu();
        if (!e) return;
        let t = await sl(fc($, `customers`, e.uid, `setting`)),
            n = e => t.docs.find(t => t.id == e)?.data();
        return {
            Pairs: n(`Pairs`),
            Tinder: n(`Tinder`),
            With: n(`With`),
            Tokare: n(`Tokare`)
        }
    }
    var Ku = `fmfmPendingCheckout`;
    async function qu() {
        await chrome.storage.local.set({
            [Ku]: Date.now()
        })
    }
    var Ju = `price_1QdnPNGIUrncLaaa8IPUXSwG`,
        Yu = `txr_1L4a1lGIUrncLaaaI5Q6RkXo`,
        Xu = `https://fmfmkun.com`,
        Zu = e => new Promise(t => setTimeout(t, e)),
        Qu = [`pairs.lv`, `with.is`, `tinder.com`, `tokyo-calendar-date.jp`];

    function $u(e, t) {
        if (!e) return t;
        try {
            let n = new URL(e);
            return n.protocol === `https:` && Qu.some(e => n.hostname === e || n.hostname.endsWith(`.${e}`)) ? n.href : t
        } catch {
            return t
        }
    }
    async function ed(e, t) {
        let n = await Fu();
        if (!n) return {
            ok: !1,
            error: `ログインしてください`
        };
        let r = await sl(fc($, `customers`, n.uid, `subscriptions`));
        if (r.docs.filter(e => [`active`, `trialing`, `past_due`].includes(e.data().status)).length > 0) return {
            ...await td(e, t),
            alreadySubscribed: !0
        };
        let i = !r.empty,
            a = await ll(fc($, `customers`, n.uid, `checkout_sessions`), {
                price: Ju,
                success_url: $u(e, `${Xu}/success#purchase`),
                cancel_url: $u(e, `${Xu}/vip`),
                mode: `subscription`,
                allow_promotion_codes: !0,
                line_items: [{
                    price: Ju,
                    quantity: 1
                }],
                trial_period_days: i ? 0 : 7,
                tax_rates: [Yu],
                collect_shipping_address: !0,
                metadata: {
                    userId: n.uid,
                    source: `extension`
                }
            });
        for (let e = 0; e < 40; e++) {
            let n = (await ol(a)).data();
            if (n?.error) return await Eu(`checkout_error`, {
                source: t ?? `unknown`,
                reason: String(n.error.message ?? ``)
            }), {
                ok: !1,
                error: n.error.message ?? `決済ページの作成に失敗しました`
            };
            if (n?.url) return await chrome.tabs.create({
                url: n.url,
                active: !0
            }), await qu(), await Eu(`checkout_open`, {
                source: t ?? `unknown`,
                trial: !i
            }), {
                ok: !0
            };
            await Zu(e < 10 ? 500 : 1e3)
        }
        return {
            ok: !1,
            error: `決済ページの準備に時間がかかっています。もう一度お試しください`
        }
    }
    async function td(e, t) {
        if (!await Fu()) return {
            ok: !1,
            error: `ログインしてください`
        };
        try {
            let {
                data: n
            } = await Wl(Nu, `ext-firestore-stripe-payments-createPortalLink`)({
                returnUrl: $u(e, `${Xu}/vip`),
                locale: `ja`
            });
            return n?.url ? (await chrome.tabs.create({
                url: n.url,
                active: !0
            }), await Eu(`portal_open`, {
                source: t ?? `unknown`
            }), {
                ok: !0
            }) : {
                ok: !1,
                error: `契約情報が見つかりませんでした`
            }
        } catch (e) {
            return console.log(e), {
                ok: !1,
                error: `契約情報が見つかりませんでした`
            }
        }
    }
    var nd = [`https://us-central1-fumufumu-extension.cloudfunctions.net/tinder_message`],
        rd = e => {
            try {
                let t = new URL(e);
                return nd.includes(`${t.origin}${t.pathname}`)
            } catch {
                return !1
            }
        };
    async function id(e, t) {
        if (!rd(e)) return [null, `blocked`];
        try {
            let n = await fetch(e, t);
            return [{
                body: await n.text(),
                status: n.status,
                statusText: n.statusText
            }, null]
        } catch (e) {
            return [null, String(e)]
        }
    }
    var ad = `__fmfm_date__`;

    function od(e) {
        if (Array.isArray(e)) return e.map(od);
        if (e && typeof e == `object`) {
            let t = e;
            return typeof t[ad] == `string` && Object.keys(t).length === 1 ? new Date(t[ad]) : Object.fromEntries(Object.entries(t).map(([e, t]) => [e, od(t)]))
        }
        return e
    }
    async function sd(e, t) {
        switch (e.type) {
            case `auth/login`:
                return Bu(e.interactive);
            case `auth/refresh`:
                return Vu();
            case `auth/logout`:
                return await Hu(), {
                    ok: !0
                };
            case `data/addResult`:
                return await Uu(od(e.data)), {
                    ok: !0
                };
            case `data/setSetting`:
                return await Wu(e.data, e.target), {
                    ok: !0
                };
            case `data/getSetting`:
                return Gu();
            case `billing/checkout`:
                return ed(e.returnUrl, e.source);
            case `billing/portal`:
                return td(e.returnUrl, e.source);
            case `analytics/track`:
                return au.includes(e.event?.n) ? (await wu({
                    ...e.event,
                    t: Number(e.event.t) || Date.now()
                }), {
                    ok: !0
                }) : {
                    ok: !1
                };
            case `onboarding/openGuide`:
                return await chrome.runtime.openOptionsPage(), {
                    ok: !0
                };
            case `fetch`:
                return t.tab ? id(e.url, e.options) : [null, `blocked`]
        }
    }
    var cd = e(() => {
        chrome.runtime.onInstalled.addListener(e => {
            e.reason === `update` ? Eu(`update`, {
                from: e.previousVersion ?? ``
            }) : e.reason === `install` && (Eu(`install`), chrome.storage.sync.get([`hasOpenedHomepage`], e => {
                e.hasOpenedHomepage || (chrome.runtime.openOptionsPage(), chrome.storage.sync.set({
                    hasOpenedHomepage: !0
                }))
            }))
        }), chrome.runtime.onStartup.addListener(() => {
            Du()
        }), chrome.runtime.onMessage.addListener((e, t, n) => t.id === chrome.runtime.id && (sd(e, t).then(n).catch(e => {
            console.log(e), n({
                ok: !1,
                error: String(e)
            })
        }), !0))
    });
    globalThis.browser?.runtime?.id ? globalThis.browser : globalThis.chrome;
    var ld = {
            debug: (...e) => ([...e], void 0),
            log: (...e) => ([...e], void 0),
            warn: (...e) => ([...e], void 0),
            error: (...e) => ([...e], void 0)
        },
        ud;
    try {
        ud = cd.main(), ud instanceof Promise && console.warn(`The background's main() function return a promise, but it must be synchronous`)
    } catch (e) {
        throw ld.error(`The background crashed on startup!`), e
    }
    return ud
})();