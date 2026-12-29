# アーキテクチャ（v7.9.6）

## 1. 3層UI

| 層 | ファイル | 役割 |
| --- | --- | --- |
| Popup | `popup.html` + `chunks/popup-*.js` | ツールバーから開く起点。ガイド・設定・状態表示 |
| Options（ガイド） | `options.html` + `chunks/options-*.js` | 6ステップのオンボーディング、設定、契約、FAQ |
| サイト内パネル | `content-scripts/content.js` + `content.css` | 対象4サイトに注入。実行・停止・カウント・アップセル・設定・ウェルカム |

共通ランタイムとフォントは `chunks/fonts-*.js` と `assets/fonts-*.css`。

## 2. Background（Service Worker）

責務:

1. **認証**: `chrome.identity.launchWebAuthFlow` → OAuth ワーカー（`fmfm-oauth2.chrome-ex.workers.dev`）→ Google の ID トークン → Firebase `signInWithCredential`。トークンは `chrome.storage.sync` の `token` キー。
2. **契約**: Firestore `customers/{uid}/subscriptions` を購読せず取得し、`iu(subs)` で状態化。Checkout は `customers/{uid}/checkout_sessions` にドキュメントを作り、40回ポーリングで `url` を受け取りタブで開く。ポータルは Callable `createPortalLink`。
3. **設定**: `customers/{uid}/setting/{site}` の読み書き（Tokare のみローカル優先）。
4. **計測**: 32イベントのホワイトリスト、キュー最大500、20件または60秒でバッチ、`fmfm_events` へ50件ずつ `addDoc`。
5. **fetch プロキシ**: content からの外部通信を代行。許可リストは `tinder_message` のみ（要検討、SECURITY.md）。
6. **状態永続化**: `count`、`fmfmPendingCheckout`、`fmfmLastPlan`、`fmfmAnalyticsQueue` などを `chrome.storage.local`。

## 3. Content（サイト内）

- サービス判定: ホスト名から Pairs / With / Tinder / Tokare を決定。
- サービス別ストア: 速度・停止条件・リロード・スワイプ条件・自動いいね・自動メッセージ。
- 巡回ループ: 一覧 → プロフィール → 戻る、訪問済み管理、スクロール追加読み込み、上限停止。
- スワイプ: カード特定 → 操作 → 次カードの確認。マッチ成立・上限・課金誘導を検知したら停止。
- 上限: `count` は4アプリ合算。無料は1日50人（Tokare は固定50）。VIPは無制限＋停止条件。
- UI: パネル、アップセル、設定、ウェルカム、特典、アカウント、past_due 警告。

## 4. データフロー

```
content panel
  │  runtime message (auth/login, billing/checkout, data/setSetting, analytics/track, fetch)
  ▼
background service worker
  │  Firebase Auth / Firestore / Stripe Checkout / Callable / fetch proxy
  ▼
Firebase project: fumufumu-extension (asia-northeast1)
Stripe: price_1QdnPNGIUrncLaaa8IPUXSwG / txr_1L4a1lGIUrncLaaaI5Q6RkXo
Cloud Functions: us-central1-fumufumu-extension.cloudfunctions.net
```

## 5. 無料 / 有料の境界

| 機能 | 無料 | 有料（isVIP） |
| --- | --- | --- |
| 1日の自動実行 | 50人で停止 | 無制限 |
| 日付リセット | 自動で0 | 自動リセットなし＋手動リセット |
| 設定パネル | アップセルで覆われる | 全項目 |
| 東カレの人数リセット | なし | あり |
| 特典記事 | なし | 3本 |
| ウェルカム | なし | 購入後24時間以内に1回 |

`isVIP = subState(subs).active || godmode.isGod`。
プラン名は `guest / free / trial / canceled / vip`。

## 6. ビルドスタック（推定）

- Vue 3（レンダー関数の形から）
- Vite（`assets/*-[hash].js|css`、`chunks/*-[hash].js`）
- Firebase JS SDK（Lite 4.20.0 相当）
- Stripe Checkout（Firebase Extension の Firestore ドキュメント経由）
- Chrome Manifest V3

元の `package.json` / `vite.config` は配布物に含まれない。
