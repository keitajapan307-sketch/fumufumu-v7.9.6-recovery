# バックエンド契約（クライアント側から復元）

配布物に含まれるのはクライアント（拡張）側だけです。Cloud Functions / Firestore ルール / Stripe 設定 / OAuth ワーカーの実装は含まれません。以下は拡張が期待する契約です。

## 1. Firebase

```json
{
  "apiKey": "AIzaSyARSKc4Rrq0VHPA-qx7XNh4g5wjyf_zFwY",
  "authDomain": "fumufumu-extension.firebaseapp.com",
  "projectId": "fumufumu-extension",
  "storageBucket": "fumufumu-extension.appspot.com",
  "messagingSenderId": "1013715547199",
  "appId": "1:1013715547199:web:83d39e91224f2a410c748a",
  "measurementId": "G-K71KP04ZXS"
}
```

- リージョン: `asia-northeast1`（Callable）
- 認証: Google サインイン（`signInWithCredential`）
- 匿名ログインは使用していない

## 2. OAuth ワーカー

`https://fmfm-oauth2.chrome-ex.workers.dev`

| エンドポイント | 用途 |
| --- | --- |
| `/auth_url?id={extId}&interactive=true` | 認可URLの取得 |
| `/access_token?code=..&id=..` | トークン交換 |
| `/access_token?refresh_token=..&id=..` | リフレッシュ |
| `https://accounts.google.com/o/oauth2/revoke?token=..` | ログアウト時の失効 |

トークンは `chrome.storage.sync` の `token` に `{access_token, refresh_token}` で保存。
検証は `oauth2.googleapis.com/tokeninfo?access_token=...` の `aud` が `1013715547199-fghihjntobbrplmv4r4efbu825q2akf8.apps.googleusercontent.com` と一致すること。

## 3. Firestore

| パス | 用途 |
| --- | --- |
| `customers/{uid}/subscriptions` | Stripe 拡張が書くサブスク。`status` / `current_period_end` / `cancel_at_period_end` / `cancel_at` を参照 |
| `customers/{uid}/checkout_sessions` | Checkout セッション作成 |
| `customers/{uid}/setting/{Pairs\|With\|Tinder\|Tokare}` | サービス別設定 |
| `customers/{uid}/setting/godmode` | `isGod`（運営側で設定） |
| `customers/{uid}/fmfmResult` | 実行結果（Date は `{__fmfm_date__: ISO}`） |
| `fmfm_events` | 計測バッチ |

### Checkout ドキュメント

```js
{
  price: 'price_1QdnPNGIUrncLaaa8IPUXSwG',
  success_url: 'https://fmfmkun.com/success#purchase',
  cancel_url: 'https://fmfmkun.com/vip',
  mode: 'subscription',
  allow_promotion_codes: true,
  line_items: [{ price: 'price_1QdnPNGIUrncLaaa8IPUXSwG', quantity: 1 }],
  trial_period_days: 7, // 初回のみ。2回目以降は0
  tax_rates: ['txr_1L4a1lGIUrncLaaaI5Q6RkXo'],
  collect_shipping_address: true,
  metadata: { userId: '<uid>', source: 'extension' }
}
```

拡張は作成後、最大40回（最初の10回は500ms間隔、以降1000ms）ポーリングし、`url` が載ったらタブで開く。

### 計測ドキュメント

```js
{
  iid: '<installId UUID>',
  uid: '<uid>',
  v: '7.9.6',
  plan: 'guest|free|trial|canceled|vip',
  day: 'YYYY-MM-DD', // JST
  createdAt: <serverTimestamp>,
  expireAt: <now + 400日>,
  events: [{ n, t, a?, p? }]
}
```

`p` は先頭12キー、文字列80字、数値は小数2桁。

## 4. Stripe

- Price: `price_1QdnPNGIUrncLaaa8IPUXSwG`（¥1,188/月）
- Tax Rate: `txr_1L4a1lGIUrncLaaaI5Q6RkXo`
- ポータル: Callable `ext-firestore-stripe-payments-createPortalLink`
  - 引数: `{ returnUrl, locale: 'ja' }`
  - 戻り値: `{ url }`
- Checkout は Firebase Extension（`firestore-stripe-payments`）のワークフローを前提。

## 5. Cloud Functions（Tinder 自動メッセージ）

`https://us-central1-fumufumu-extension.cloudfunctions.net/tinder_message`

- `GET ?message=...` または `?command=myscore`
- ヘッダ: `F-AUTH-TOKEN`（Tinder の `TinderWeb/APIToken`）、`F-DEVICE-ID`（`TinderWeb/uuid`）、`F-USER-AGENT`、`F-TIME`

**この経路は利用者のTinder認証トークンを外部へ送ります。** 復元・再公開の判断は別途行い、推奨は無効化です（`docs/SECURITY.md`）。

## 6. 動作に必要な資産

1. Firebase プロジェクト `fumufumu-extension`（Auth / Firestore / Functions / Storage）
2. Firestore ルールとインデックス（`customers/*`, `fmfm_events`）
3. Stripe アカウント、Price と Tax Rate、Firebase Extension の設定
4. OAuth ワーカー（Cloudflare Workers）と Google OAuth クライアント
5. `tinder_message` の Cloud Functions（無効化するなら不要）
6. 独自ドメイン `fmfmkun.com` の success / vip ページ

これらがない場合、`dist/` のログイン・決済・ポータルはエラーになります。無料機能の表示だけならバックエンドなしでも動きます。
