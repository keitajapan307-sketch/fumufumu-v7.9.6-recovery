import {
    A as e,
    C as t,
    D as n,
    E as r,
    M as i,
    N as a,
    O as o,
    P as s,
    S as c,
    T as ee,
    _ as l,
    a as u,
    b as d,
    c as te,
    d as ne,
    f as re,
    g as f,
    h as ie,
    j as p,
    l as ae,
    m,
    n as h,
    o as oe,
    p as g,
    r as _,
    t as se,
    u as v,
    v as y,
    w as b,
    x,
    y as S
} from "./fonts-80OOHDZ6.js";

function C(e) {
    return chrome.runtime.sendMessage(e)
}
var ce = {
        class: `page`
    },
    le = {
        class: `steps`,
        "aria-label": `ガイドの進み具合`
    },
    ue = {
        class: `steps__num`
    },
    de = {
        class: `steps__label`
    },
    fe = {
        key: 0,
        class: `card`
    },
    pe = {
        key: 0,
        class: `center`
    },
    me = {
        class: `actions actions--center`
    },
    he = {
        key: 1,
        class: `center`
    },
    ge = {
        class: `apps`
    },
    _e = [`disabled`, `onClick`],
    w = {
        class: `app__name`
    },
    T = {
        key: 0,
        class: `app__soon`
    },
    E = {
        class: `actions`
    },
    D = [`disabled`],
    O = {
        key: 2,
        class: `center`
    },
    k = {
        key: 0,
        class: `account`
    },
    A = [`src`],
    j = {
        class: `account__info`
    },
    M = {
        class: `account__name`
    },
    N = {
        class: `account__mail`
    },
    P = [`disabled`],
    F = {
        key: 2,
        class: `error`
    },
    I = {
        class: `actions`
    },
    ve = [`disabled`],
    ye = {
        key: 3,
        class: `center`
    },
    be = {
        class: `lead`
    },
    xe = {
        class: `todo`
    },
    Se = {
        key: 0,
        class: `todo__item`
    },
    Ce = {
        class: `todo__item`
    },
    we = {
        class: `todo__num`
    },
    Te = {
        class: `todo__item`
    },
    Ee = {
        class: `todo__num`
    },
    De = {
        class: `todo__item`
    },
    Oe = {
        class: `todo__num`
    },
    ke = {
        key: 0,
        class: `result`
    },
    Ae = {
        class: `result__title`
    },
    je = {
        class: `result__text`
    },
    Me = {
        key: 1,
        class: `waiting`
    },
    Ne = {
        key: 2,
        class: `trust`
    },
    Pe = {
        class: `actions`
    },
    Fe = {
        key: 4,
        class: `center`
    },
    Ie = {
        class: `lead`
    },
    Le = {
        class: `tour-intro`
    },
    Re = {
        class: `tour-intro__text`
    },
    ze = {
        key: 0,
        class: `waiting`
    },
    Be = {
        key: 1,
        class: `vip-note`
    },
    Ve = {
        class: `actions`
    },
    He = {
        class: `feats`
    },
    Ue = {
        class: `feat`
    },
    We = {
        class: `feat__visual`
    },
    Ge = {
        class: `mock-range`
    },
    Ke = {
        class: `mock-range__tip`
    },
    qe = {
        class: `feat__title`
    },
    Je = {
        class: `feat__rec`
    },
    Ye = {
        class: `feat`
    },
    Xe = {
        class: `feat__rec`
    },
    Ze = {
        key: 0,
        class: `feat`
    },
    Qe = {
        class: `feat__visual`
    },
    $e = {
        class: `mock-reload`
    },
    et = {
        class: `mock-reload__label`
    },
    tt = {
        class: `feat__rec`
    },
    nt = {
        key: 1,
        class: `feat`
    },
    rt = {
        key: 0,
        class: `vip-note`
    },
    it = {
        class: `actions`
    },
    at = {
        key: 5,
        class: `center`
    },
    ot = {
        class: `goal`
    },
    st = {
        class: `goal__num`
    },
    ct = {
        class: `goal__note`
    },
    lt = {
        class: `road`
    },
    ut = {
        class: `road__item is-done`
    },
    dt = {
        class: `road__what`
    },
    ft = {
        class: `road__item is-next`
    },
    pt = {
        class: `road__when`
    },
    mt = {
        key: 0,
        class: `road__what`
    },
    ht = {
        key: 1,
        class: `road__what`
    },
    gt = {
        class: `free-note`
    },
    _t = {
        class: `actions actions--center`
    },
    vt = [`disabled`],
    yt = {
        key: 0,
        class: `error`
    },
    bt = {
        class: `actions`
    },
    xt = {
        key: 1,
        class: `actions`
    },
    St = {
        key: 6,
        class: `center`
    },
    Ct = {
        class: `lead`
    },
    wt = {
        class: `actions`
    };
ie(h(b({
    __name: `Guide`,
    setup(ie) {
        let h = p(),
            b = p(null),
            L = p(!1),
            R = p(``),
            z = l(() => [{
                id: `welcome`,
                label: `ようこそ`
            }, {
                id: `app`,
                label: `アプリ選択`
            }, {
                id: `login`,
                label: `ログイン`
            }, {
                id: `try`,
                label: `${U.value.verb}体験`
            }, {
                id: `setting`,
                label: `便利な設定`
            }, {
                id: `habit`,
                label: `毎日の習慣`
            }]),
            B = l(() => {
                let e = z.value.findIndex(e => e.id === h.value?.step);
                return e === -1 ? z.value.length : e
            }),
            V = l(() => v(h.value?.app) ? h.value.app : `Pairs`);
        e(() => h.value?.step, (e, t) => {
            e && e !== t && m(`guide_view`, {
                step: e
            }, h.value?.app)
        });
        let H = l(() => _[V.value].name),
            U = l(() => _[V.value]),
            Tt = l(() => te(V.value)),
            Et = async () => {
                h.value = await g({
                    coaching: !0,
                    tour: `setting`,
                    app: V.value
                }), await q()
            }, W = l(() => +!!U.value.needsMobileView), G = l(() => U.value.dailyGoal.toLocaleString()), Dt = l(() => U.value.verb === `足あと` ? `10人に足あとをつけてみよう` : `10人をスワイプしてみよう`), Ot = [{
                id: `Pairs`,
                name: `Pairs`,
                ready: !0
            }, {
                id: `With`,
                name: `with`,
                ready: !0
            }, {
                id: `Tinder`,
                name: `Tinder`,
                ready: !0
            }, {
                id: `Tokare`,
                name: `東カレデート`,
                ready: !0
            }], K = async e => {
                h.value = await g({
                    step: e
                }), window.scrollTo({
                    top: 0,
                    behavior: `smooth`
                })
            }, kt = async e => {
                h.value = await g({
                    app: e
                })
            }, At = async () => {
                L.value = !0, R.value = ``;
                try {
                    let e = await C({
                        type: `auth/login`,
                        interactive: !0
                    });
                    b.value = e?.ok ? e.user : null, b.value || (R.value = `ログインできませんでした。もう一度お試しください。`)
                } finally {
                    L.value = !1
                }
            }, q = async () => {
                let e = await chrome.tabs.create({
                    url: _[V.value].searchUrl,
                    active: !0
                });
                if (e.id !== void 0) {
                    let t = {
                        tabId: e.id,
                        app: V.value
                    };
                    await chrome.storage.session.set({
                        [u]: t
                    }).catch(() => {})
                }
            }, J = async () => {
                try {
                    let e = (await chrome.storage.session.get(u))[u];
                    if (!e || e.app !== V.value || await chrome.tabs.sendMessage(e.tabId, {
                            type: `fmfm/whichApp`
                        }) !== e.app) return !1;
                    let t = await chrome.tabs.update(e.tabId, {
                        active: !0
                    });
                    return t?.windowId !== void 0 && await chrome.windows.update(t.windowId, {
                        focused: !0
                    }), !0
                } catch {
                    return !1
                }
            }, Y = async (e = !0) => {
                if (e) {
                    h.value = await g({
                        coaching: !0,
                        app: V.value
                    }), await q();
                    return
                }
                if (await J()) return;
                let t = _[V.value].searchUrl,
                    n = await chrome.tabs.getCurrent();
                n?.id === void 0 ? await chrome.tabs.create({
                    url: t,
                    active: !0
                }) : await chrome.tabs.update(n.id, {
                    url: t
                })
            }, X = p(!1), Z = p(``), jt = async () => {
                X.value = !0, Z.value = ``;
                try {
                    m(`checkout_click`, {
                        source: `guide`
                    }, V.value);
                    let e = await C({
                        type: `billing/checkout`,
                        returnUrl: U.value.searchUrl,
                        source: `guide`
                    });
                    e?.ok ? await Q() : Z.value = e?.error ?? `決済ページを開けませんでした`
                } finally {
                    X.value = !1
                }
            }, Q = async () => {
                h.value = await g({
                    step: `done`,
                    coaching: !1,
                    completedAt: new Date().toISOString()
                })
            }, Mt = async () => {
                h.value = await re()
            }, $ = (e, t) => {
                t === `local` && e.onboarding && (h.value = e[oe].newValue)
            };
        return r(async () => {
            h.value = await ne() ?? await g(ae()), chrome.storage.onChanged.addListener($);
            let e = await C({
                type: `auth/refresh`
            }).catch(() => void 0);
            e?.ok && (b.value = e.user)
        }), ee(() => chrome.storage.onChanged.removeListener($)), (e, r) => (n(), d(`div`, ce, [r[74] ||= y(`header`, {
            class: `top`
        }, [y(`img`, {
            class: `top__logo`,
            src: `/src/assets/128.png`,
            alt: ``
        }), y(`span`, {
            class: `top__name`
        }, `ふむふむ君`), y(`span`, {
            class: `top__sub`
        }, `使い方ガイド`)], -1), y(`ol`, le, [(n(!0), d(f, null, o(z.value, (e, t) => (n(), d(`li`, {
            key: e.id,
            class: a([`steps__item`, {
                "is-done": t < B.value,
                "is-current": t === B.value
            }])
        }, [y(`span`, ue, s(t < B.value ? `✓` : t + 1), 1), y(`span`, de, s(e.label), 1)], 2))), 128))]), h.value ? (n(), d(`main`, fe, [h.value.step === `welcome` ? (n(), d(`section`, pe, [r[16] ||= y(`p`, {
            class: `eyebrow`
        }, `STEP 1`, -1), r[17] ||= y(`h1`, null, `足あとで、見つけてもらおう`, -1), r[18] ||= y(`p`, {
            class: `lead`
        }, `3分で使い方がわかります`, -1), r[19] ||= y(`div`, {
            class: `flow`
        }, [y(`div`, {
            class: `flow__item`
        }, [y(`span`, {
            class: `flow__icon`
        }, [y(`span`, {
            class: `paw`,
            role: `img`,
            "aria-label": `足あと`
        })]), y(`p`, {
            class: `flow__title`
        }, `足あとをつける`)]), y(`span`, {
            class: `flow__arrow`
        }, `→`), y(`div`, {
            class: `flow__item`
        }, [y(`span`, {
            class: `flow__icon`
        }, `👀`), y(`p`, {
            class: `flow__title`
        }, `相手が気づく`)]), y(`span`, {
            class: `flow__arrow`
        }, `→`), y(`div`, {
            class: `flow__item`
        }, [y(`span`, {
            class: `flow__icon`
        }, `💌`), y(`p`, {
            class: `flow__title`
        }, `いいねが届く`)])], -1), r[20] ||= y(`p`, {
            class: `pill`
        }, [c(`ふむふむ君は `), y(`b`, null, [y(`span`, {
            class: `paw`,
            role: `img`,
            "aria-label": `足あと`
        }), c(` を自動`)]), c(`でつけてくれます`)], -1), y(`div`, me, [y(`button`, {
            class: `btn btn--primary btn--big`,
            onClick: r[0] ||= e => K(`app`)
        }, `はじめる`)])])) : h.value.step === `app` ? (n(), d(`section`, he, [r[21] ||= y(`p`, {
            class: `eyebrow`
        }, `STEP 2`, -1), r[22] ||= y(`h1`, null, `まずはどのアプリで試す？`, -1), r[23] ||= y(`p`, {
            class: `lead`
        }, [y(`span`, {
            class: `nowrap`
        }, `ほかのアプリでも、`), y(`span`, {
            class: `nowrap`
        }, `あとからそのまま使えます`)], -1), y(`div`, ge, [(n(), d(f, null, o(Ot, e => y(`button`, {
            key: e.id,
            class: a([`app`, {
                "is-selected": h.value.app === e.id,
                "is-disabled": !e.ready
            }]),
            disabled: !e.ready,
            onClick: t => kt(e.id)
        }, [t(se, {
            app: e.id,
            size: 56,
            class: `app__icon`
        }, null, 8, [`app`]), y(`span`, w, s(e.name), 1), e.ready ? S(``, !0) : (n(), d(`span`, T, `準備中`))], 10, _e)), 64))]), y(`div`, E, [y(`button`, {
            class: `btn btn--ghost`,
            onClick: r[1] ||= e => K(`welcome`)
        }, `戻る`), y(`button`, {
            class: `btn btn--primary`,
            disabled: !i(v)(h.value.app),
            onClick: r[2] ||= e => K(`login`)
        }, `次へ`, 8, D)])])) : h.value.step === `login` ? (n(), d(`section`, O, [r[26] ||= y(`p`, {
            class: `eyebrow`
        }, `STEP 3`, -1), r[27] ||= y(`h1`, null, `Googleでログイン`, -1), r[28] ||= y(`p`, {
            class: `lead`
        }, `設定の保存に使います`, -1), b.value ? (n(), d(`div`, k, [y(`img`, {
            src: b.value.profileImage,
            alt: ``,
            class: `account__img`,
            referrerpolicy: `no-referrer`
        }, null, 8, A), y(`div`, j, [y(`p`, M, s(b.value.nickName), 1), y(`p`, N, s(b.value.email), 1)]), r[24] ||= y(`span`, {
            class: `account__ok`
        }, `✓ OK`, -1)])) : (n(), d(`button`, {
            key: 1,
            class: `btn btn--google btn--big`,
            disabled: L.value,
            onClick: At
        }, [r[25] ||= y(`span`, {
            class: `btn__g`
        }, `G`, -1), c(s(L.value ? `ログイン中...` : `Googleでログイン`), 1)], 8, P)), R.value ? (n(), d(`p`, F, s(R.value), 1)) : S(``, !0), r[29] ||= y(`p`, {
            class: `trust`
        }, `🔒 マッチングアプリのID・パスワードは不要`, -1), y(`div`, I, [y(`button`, {
            class: `btn btn--ghost`,
            onClick: r[3] ||= e => K(`app`)
        }, `戻る`), y(`button`, {
            class: `btn btn--primary`,
            disabled: !b.value,
            onClick: r[4] ||= e => K(`try`)
        }, `次へ`, 8, ve)])])) : h.value.step === `try` ? (n(), d(`section`, ye, [r[38] ||= y(`p`, {
            class: `eyebrow`
        }, `STEP 4`, -1), y(`h1`, null, s(Dt.value), 1), y(`p`, be, s(H.value) + ` の画面で案内します`, 1), y(`div`, xe, [U.value.needsMobileView ? (n(), d(`div`, Se, [...r[30] ||= [y(`span`, {
            class: `todo__num`
        }, `1`, -1), c(`スマホ表示に`, -1), y(`br`, null, null, -1), c(`切り替える `, -1)]])) : S(``, !0), y(`div`, Ce, [y(`span`, we, s(W.value + 1), 1), c(s(H.value) + `に`, 1), r[31] ||= y(`br`, null, null, -1), r[32] ||= c(`ログイン`, -1)]), y(`div`, Te, [y(`span`, Ee, s(W.value + 2), 1), c(s(U.value.pageLabel) + `を`, 1), r[33] ||= y(`br`, null, null, -1), r[34] ||= c(`開く`, -1)]), y(`div`, De, [y(`span`, Oe, s(W.value + 3), 1), r[35] ||= y(`span`, null, [y(`span`, {
            class: `paw`,
            role: `img`,
            "aria-label": `足あと`
        }), c(` ボタンを`), y(`br`), c(`押す`)], -1)])]), h.value.firstRun ? (n(), d(`div`, ke, [r[36] ||= y(`span`, {
            class: `result__icon`
        }, `🎉`, -1), y(`div`, null, [y(`p`, Ae, s(h.value.firstRun.count) + `人に` + s(U.value.verb) + `完了！`, 1), y(`p`, je, s(U.value.reaction), 1)])])) : h.value.coaching ? (n(), d(`div`, Me, [r[37] ||= y(`span`, {
            class: `waiting__dot`
        }, null, -1), c(s(H.value) + `で体験中…終わると自動で進みます `, 1)])) : U.value.tip ? (n(), d(`p`, Ne, `💡 ` + s(U.value.tip), 1)) : S(``, !0), y(`div`, Pe, [y(`button`, {
            class: `btn btn--ghost`,
            onClick: r[5] ||= e => K(`login`)
        }, `戻る`), h.value.firstRun ? (n(), d(`button`, {
            key: 0,
            class: `btn btn--primary`,
            onClick: r[6] ||= e => K(`setting`)
        }, `次へ`)) : (n(), d(f, {
            key: 1
        }, [y(`button`, {
            class: `btn btn--link`,
            onClick: r[7] ||= e => K(`setting`)
        }, `あとで`), y(`button`, {
            class: `btn btn--primary`,
            onClick: r[8] ||= e => Y()
        }, s(H.value) + `を開く`, 1)], 64))])])) : h.value.step === `setting` ? (n(), d(`section`, Fe, [r[54] ||= y(`p`, {
            class: `eyebrow`
        }, `STEP 5`, -1), r[55] ||= y(`h1`, null, `設定で、もっと自分好みに`, -1), y(`p`, Ie, [c(s(H.value) + `のパネルの `, 1), r[39] ||= y(`span`, {
            class: `gear-chip`
        }, `⚙ 設定`, -1), r[40] ||= c(` から変えられます`, -1)]), Tt.value ? (n(), d(f, {
            key: 0
        }, [y(`div`, Le, [r[43] ||= y(`div`, {
            class: `tour-intro__mock`
        }, [y(`span`, {
            class: `tour-intro__panel`
        }, [y(`span`, {
            class: `paw`,
            role: `img`,
            "aria-label": `足あと`
        }), y(`span`, {
            class: `tour-intro__gear`
        }, `⚙ 設定`)]), y(`span`, {
            class: `tour-intro__arrow`
        }, `→`), y(`span`, {
            class: `tour-intro__sheet`
        }, [y(`i`), y(`i`), y(`i`)])], -1), y(`p`, Re, [c(s(H.value) + `の画面で、実際の設定画面を開きながら`, 1), r[41] ||= y(`br`, null, null, -1), r[42] ||= c(`1つずつ案内します`, -1)])]), h.value.tour && h.value.coaching ? (n(), d(`div`, ze, [r[44] ||= y(`span`, {
            class: `waiting__dot`
        }, null, -1), c(s(H.value) + `で案内中…終わると自動で進みます `, 1)])) : S(``, !0), !b.value?.isVIP && !U.value.free ? (n(), d(`p`, Be, `👑 設定は有料プランの機能です`)) : S(``, !0), y(`div`, Ve, [y(`button`, {
            class: `btn btn--ghost`,
            onClick: r[9] ||= e => K(`try`)
        }, `戻る`), y(`button`, {
            class: `btn btn--link`,
            onClick: r[10] ||= e => K(`habit`)
        }, `あとで`), y(`button`, {
            class: `btn btn--primary`,
            onClick: Et
        }, s(H.value) + `で設定を見る`, 1)])], 64)) : (n(), d(f, {
            key: 1
        }, [y(`div`, He, [y(`div`, Ue, [y(`div`, We, [y(`div`, Ge, [y(`span`, Ke, s(U.value.speed.min) + `秒 - ` + s(U.value.speed.max) + `秒`, 1), r[45] ||= y(`span`, {
            class: `mock-range__track`
        }, [y(`span`, {
            class: `mock-range__fill`
        })], -1), r[46] ||= y(`span`, {
            class: `mock-range__knob`,
            style: {
                left: `12%`
            }
        }, null, -1), r[47] ||= y(`span`, {
            class: `mock-range__knob`,
            style: {
                left: `42%`
            }
        }, null, -1)])]), y(`p`, qe, s(U.value.verb) + `速度`, 1), r[48] ||= y(`p`, {
            class: `feat__text`
        }, [c(`速さをランダムにして`), y(`br`), c(`人間らしく`)], -1), y(`span`, Je, `おすすめ ` + s(U.value.speed.min) + `〜` + s(U.value.speed.max) + `秒`, 1)]), y(`div`, Ye, [r[49] ||= x(`<div class="feat__visual" data-v-934b61de><div class="mock-ring" data-v-934b61de><svg viewBox="0 0 88 88" aria-hidden="true" data-v-934b61de><circle cx="44" cy="44" r="40" class="mock-ring__track" data-v-934b61de></circle><circle cx="44" cy="44" r="40" class="mock-ring__bar" data-v-934b61de></circle></svg><span class="mock-ring__btn" data-v-934b61de><b data-v-934b61de>停止</b>あと300人</span></div></div><p class="feat__title" data-v-934b61de>止める条件</p><p class="feat__text" data-v-934b61de>決めた人数で<br data-v-934b61de>自動ストップ</p>`, 3), y(`span`, Xe, `おすすめ 1日` + s(G.value) + `人`, 1)]), U.value.extra.kind === `reload` ? (n(), d(`div`, Ze, [y(`div`, Qe, [y(`div`, $e, [r[50] ||= y(`span`, {
            class: `mock-reload__icon`
        }, `↻`, -1), y(`span`, et, s(U.value.extra.every) + `人ごと`, 1)])]), r[51] ||= y(`p`, {
            class: `feat__title`
        }, `定期的なリロード`, -1), r[52] ||= y(`p`, {
            class: `feat__text`
        }, [c(`画面を更新して`), y(`br`), c(`今いる人に届ける`)], -1), y(`span`, tt, `おすすめ ` + s(U.value.extra.every) + `人ごと`, 1)])) : (n(), d(`div`, nt, [...r[53] ||= [x(`<div class="feat__visual" data-v-934b61de><div class="mock-msg" data-v-934b61de><span class="mock-msg__bubble" data-v-934b61de>はじめまして！</span><span class="mock-msg__label" data-v-934b61de>マッチ後に自動送信</span></div></div><p class="feat__title" data-v-934b61de>自動メッセージ</p><p class="feat__text" data-v-934b61de>マッチした相手に<br data-v-934b61de>最初のひと言を送る</p><span class="feat__rec" data-v-934b61de>返信のきっかけに</span>`, 4)]]))]), b.value?.isVIP ? S(``, !0) : (n(), d(`p`, rt, `👑 設定は有料プランの機能です`)), y(`div`, it, [y(`button`, {
            class: `btn btn--ghost`,
            onClick: r[11] ||= e => K(`try`)
        }, `戻る`), y(`button`, {
            class: `btn btn--primary`,
            onClick: r[12] ||= e => K(`habit`)
        }, `次へ`)])], 64))])) : h.value.step === `habit` ? (n(), d(`section`, at, [r[67] ||= y(`p`, {
            class: `eyebrow`
        }, `STEP 6`, -1), y(`h1`, null, s(U.value.verb) + `は「続けた人」が勝つ`, 1), r[68] ||= y(`p`, {
            class: `lead`
        }, `毎日コツコツが、いちばんの近道です`, -1), y(`div`, ot, [r[57] ||= y(`p`, {
            class: `goal__label`
        }, `1日の目安`, -1), y(`p`, st, [y(`b`, null, s(G.value), 1), r[56] ||= c(`人`, -1)]), y(`p`, ct, s(U.value.goalNote), 1)]), y(`ol`, lt, [y(`li`, ut, [r[58] ||= y(`span`, {
            class: `road__dot`
        }, `✓`, -1), r[59] ||= y(`p`, {
            class: `road__when`
        }, `今日`, -1), y(`p`, dt, s(h.value.firstRun?.count ?? i(10)) + `人で体験`, 1)]), y(`li`, ft, [r[64] ||= y(`span`, {
            class: `road__dot`
        }, `7`, -1), y(`p`, pt, s(U.value.free ? `1週間` : `7日間`), 1), U.value.free ? (n(), d(`p`, mt, [c(`毎日` + s(G.value) + `人`, 1), r[60] ||= y(`br`, null, null, -1), r[61] ||= c(`続ける`, -1)])) : (n(), d(`p`, ht, [r[62] ||= c(`無料トライアルで`, -1), r[63] ||= y(`br`, null, null, -1), c(`毎日` + s(G.value) + `人`, 1)]))]), r[65] ||= y(`li`, {
            class: `road__item is-goal`
        }, [y(`span`, {
            class: `road__dot`
        }, `🎉`), y(`p`, {
            class: `road__when`
        }, `1ヶ月後`), y(`p`, {
            class: `road__what`
        }, [c(`いいね・マッチの`), y(`br`), c(`変化を実感！`)])], -1)]), !b.value?.isVIP && !U.value.free ? (n(), d(f, {
            key: 0
        }, [y(`p`, gt, `無料プランは1日50人まで。目安の` + s(G.value) + `人は有料プランで` + s(U.value.verb === `足あと` ? `つけられます` : `スワイプできます`), 1), y(`div`, _t, [y(`button`, {
            class: `btn btn--primary btn--trial`,
            disabled: X.value,
            onClick: jt
        }, s(X.value ? `準備中...` : `7日間 無料で試す`), 9, vt)]), r[66] ||= y(`p`, {
            class: `small`
        }, `初回のみ・7日以内に解約すれば料金はかかりません`, -1), Z.value ? (n(), d(`p`, yt, s(Z.value), 1)) : S(``, !0), y(`div`, bt, [y(`button`, {
            class: `btn btn--ghost`,
            onClick: r[13] ||= e => K(`setting`)
        }, `戻る`), y(`button`, {
            class: `btn btn--link`,
            onClick: Q
        }, `無料プランで続ける`)])], 64)) : (n(), d(`div`, xt, [y(`button`, {
            class: `btn btn--ghost`,
            onClick: r[14] ||= e => K(`setting`)
        }, `戻る`), y(`button`, {
            class: `btn btn--primary`,
            onClick: Q
        }, `完了`)])), r[69] ||= y(`p`, {
            class: `disclaimer`
        }, `※ 効果には個人差があります`, -1)])) : h.value.step === `done` ? (n(), d(`section`, St, [r[72] ||= y(`p`, {
            class: `eyebrow`
        }, `READY`, -1), r[73] ||= y(`h1`, null, `準備OK！`, -1), y(`p`, Ct, [r[70] ||= c(`毎日 `, -1), r[71] ||= y(`span`, {
            class: `paw`,
            role: `img`,
            "aria-label": `足あと`
        }, null, -1), c(` を押して、1日` + s(G.value) + `人を目安に続けよう`, 1)]), y(`div`, wt, [y(`button`, {
            class: `btn btn--link`,
            onClick: Mt
        }, `最初から見る`), y(`button`, {
            class: `btn btn--primary`,
            onClick: r[15] ||= e => Y(!1)
        }, s(H.value) + `を開く`, 1)])])) : S(``, !0)])) : S(``, !0)]))
    }
}), [
    [`__scopeId`, `data-v-934b61de`]
])).mount(`#app`);