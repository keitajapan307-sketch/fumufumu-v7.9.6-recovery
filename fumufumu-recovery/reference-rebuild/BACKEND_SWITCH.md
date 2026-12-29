# バックエンド切替ガイド（reference-rebuild）

`reference-rebuild/` の課金・設定・計測はローカルモックです。実バックエンドへ切り替えるための境界と手順を示します。原本（`dist/`）は最初から Firebase / Stripe に接続済みです。

## 1. 置き換える境界

`background/service-worker.js` の次の関数を差し替える。

| モック | 実装で呼ぶもの |
| --- | --- |
| `checkout()` | Firestore `customers/{uid}/checkout_sessions` へ `addDoc` → ポーリング |
| `portal()` | Callable `ext-firestore-stripe-payments-createPortalLink` |
| `mockCheckoutComplete()` | Stripe Webhook / Firestore トリガー（クライアントでは呼ばない） |
| `getState()` の `maaSubs` 読み出し | Firestore `customers/{uid}/subscriptions` |
| `setSetting()` | Firestore `customers/{uid}/setting/{site}` |
| `track()` / `flushAnalytics()` | Firestore `fmfm_events` へ `addDoc` |
| `login()` | `chrome.identity` → OAuth ワーカー → Firebase `signInWithCredential` |

## 2. 依存

- Firebase JS SDK（Auth / Firestore / Functions）
- Stripe Checkout は Firebase Extension（`firestore-stripe-payments`）を前提
- Vite などでバンドルし、Service Worker に読み込む（リモートスクリプトは拡張CSPで禁止）

## 3. 設定

`src-recovered/constants.json` の値を使う。

```js
const firebaseConfig = {
  apiKey: 'AIzaSyARSKc4Rrq0VHPA-qx7XNh4g5wjyf_zFwY',
  authDomain: 'fumufumu-extension.firebaseapp.com',
  projectId: 'fumufumu-extension',
  storageBucket: 'fumufumu-extension.appspot.com',
  messagingSenderId: '1013715547199',
  appId: '1:1013715547199:web:83d39e91224f2a410c748a',
  measurementId: 'G-K71KP04ZXS'
};
const stripe = {
  priceId: 'price_1QdnPNGIUrncLaaa8IPUXSwG',
  taxRateId: 'txr_1L4a1lGIUrncLaaaI5Q6RkXo'
};
```

Secret はクライアントに置かない。Stripe シークレット・Admin 権限はサーバー側のみ。

## 4. データ契約

`docs/BACKEND_CONTRACT.md` を参照。

- Checkout ドキュメントのフィールドは原本どおり。
- `trial_period_days` は `checkout_sessions` が空なら7、そうでなければ0。
- `fmfm_events` は50件バッチ、`expireAt` は+400日。

## 5. セキュリティ

- Tinder の `APIToken` を外部へ送る実装は追加しない。
- fetch プロキシを使う場合は許可リストを空にするか、自社ドメインに限定する。
- `collect_shipping_address` は物理商品がないなら `false` を検討。

## 6. 検証

1. Firebase Emulator（Auth / Firestore / Functions）でログイン・Checkout・ポータルを確認。
2. Stripe テストモードの Price に差し替えて決済を確認。
3. `plan_change` と `fmfm_events` の形を原本と照合。
