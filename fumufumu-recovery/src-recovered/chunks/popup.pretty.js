import {
    C as e,
    D as t,
    E as n,
    N as r,
    O as i,
    P as a,
    _ as o,
    b as s,
    d as c,
    f as l,
    g as u,
    h as d,
    i as f,
    j as p,
    k as m,
    m as h,
    n as g,
    t as _,
    v,
    w as y,
    x as b,
    y as x
} from "./fonts-80OOHDZ6.js";
var S = y({
        name: `Popup`,
        components: {
            AppBadge: _
        },
        computed: {},
        methods: {
            open(e) {
                h(`popup_click`, {
                    target: new URL(e).hostname
                }), window.open(`${e}`)
            }
        },
        setup(e) {
            let t = [{
                    app: `Pairs`,
                    name: `Pairs`,
                    url: `https://pairs.lv/search`
                }, {
                    app: `With`,
                    name: `with`,
                    url: `https://with.is/search`
                }, {
                    app: `Tinder`,
                    name: `Tinder`,
                    url: `https://tinder.com/`
                }, {
                    app: `Tokare`,
                    name: `東カレデート`,
                    url: `https://tokyo-calendar-date.jp/ja`
                }],
                r = chrome.runtime.getURL(`src/assets/howto_thumb.jpg`),
                i = p();
            n(async () => {
                i.value = await c(), h(`popup_open`, {
                    guide: a.value
                })
            });
            let a = o(() => {
                    let e = i.value?.step;
                    return !e || e === `welcome` ? `new` : e === `done` ? `done` : `doing`
                }),
                s = o(() => a.value === `new` ? `未開始` : a.value === `done` ? `完了` : `途中（STEP ${f.indexOf(i.value.step)+1}/${f.length-1}）`),
                u = async () => {
                    h(`popup_click`, {
                        target: a.value === `done` ? `guide_restart` : `guide`
                    }), await chrome.runtime.openOptionsPage(), window.close()
                };
            return {
                watchUrl: `https://www.youtube.com/watch?v=6dOqkOl2dA0`,
                thumbUrl: r,
                appLinks: t,
                guideStatus: a,
                guideStatusLabel: s,
                openGuide: u,
                restartGuide: async () => {
                    i.value = await l(), await u()
                }
            }
        }
    }),
    C = {
        id: `fmfm-controller`
    },
    w = {
        class: `k-py-4 k-w-[560px] k-flex k-flex-col k-justify-center k-items-center k-gap-4`
    },
    T = {
        class: `k-w-[520px]`
    },
    E = [`href`],
    D = [`src`],
    O = {
        class: `guide`
    },
    k = {
        class: `guide__info`
    },
    A = {
        class: `guide__status`
    },
    j = {
        key: 0
    },
    M = {
        class: `guide__actions`
    },
    N = {
        class: `k-flex k-flex-row k-justify-center k-gap-4`
    },
    P = [`title`, `onClick`];

function F(n, o, c, l, d, f) {
    let p = m(`AppBadge`);
    return t(), s(`div`, C, [v(`div`, w, [o[4] ||= v(`h1`, {
        class: `k-text-lg k-text-white k-font-bold`
    }, `使い方をチェック`, -1), v(`div`, T, [v(`a`, {
        class: `video_thumb`,
        href: n.watchUrl,
        target: `_blank`,
        rel: `noopener`,
        title: `YouTubeで使い方動画を見る`
    }, [v(`img`, {
        src: n.thumbUrl,
        alt: `ふむふむ君の使い方動画`
    }, null, 8, D), o[2] ||= b(`<span class="video_play" aria-hidden="true" data-v-df819a52><svg viewBox="0 0 68 48" width="68" height="48" data-v-df819a52><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00" data-v-df819a52></path><path d="M45 24 27 14v20" fill="#fff" data-v-df819a52></path></svg></span><span class="video_label" data-v-df819a52>YouTubeで使い方を見る（約3分）</span>`, 2)], 8, E), v(`div`, O, [v(`div`, k, [o[3] ||= v(`p`, {
        class: `guide__title`
    }, `使い方ガイド`, -1), v(`p`, A, [v(`span`, {
        class: r([`guide__badge`, `is-${n.guideStatus}`])
    }, a(n.guideStatusLabel), 3), n.guideStatus === `new` ? (t(), s(`span`, j, `実際に足あとをつけながら3分で覚えられます`)) : x(``, !0)])]), v(`div`, M, [v(`button`, {
        class: `guide__primary`,
        onClick: o[0] ||= e => n.guideStatus === `done` ? n.restartGuide() : n.openGuide()
    }, a(n.guideStatus === `new` ? `ガイドをはじめる` : n.guideStatus === `doing` ? `続きから再開` : `チュートリアルをやり直す`), 1), n.guideStatus === `doing` ? (t(), s(`button`, {
        key: 0,
        class: `guide__link`,
        onClick: o[1] ||= (...e) => n.restartGuide && n.restartGuide(...e)
    }, `最初からやり直す`)) : x(``, !0)])])]), o[5] ||= v(`h1`, {
        class: `k-text-lg k-text-white k-font-bold`
    }, ` 対応アプリに移動して足あと営業をはじめよう！ `, -1), v(`div`, N, [(t(!0), s(u, null, i(n.appLinks, r => (t(), s(`button`, {
        key: r.app,
        type: `button`,
        class: `app-link`,
        title: `${r.name}を開く`,
        onClick: e => n.open(r.url)
    }, [e(p, {
        app: r.app,
        size: 48
    }, null, 8, [`app`])], 8, P))), 128))])])])
}
d(g(S, [
    [`render`, F],
    [`__scopeId`, `data-v-df819a52`]
])).mount(`#app`);