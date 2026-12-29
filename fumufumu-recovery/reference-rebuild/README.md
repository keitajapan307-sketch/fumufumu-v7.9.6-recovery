# MatchAuto Assistant v1.1.0 — 課金フロー再現デモ

ふむふむ君 v7.9.6 の静的分析（ANALYSIS.md / 解答資料）を基に、**無料と有料の境界・上限・設定・決済導線・計測**を外部通信なしで再現した独自実装です。Google OAuth・Stripe・Firestore・Cloud Functions はすべてローカルのモックに置き換えています。実サイトの自動操作は意図的に未実装です（後述）。

## 1. セットアップ

1. Chrome で `chrome://extensions` を開く
2. 「デベロッパーモード」を有効にする
3. 「パッケージ化されていない拡張機能を読み込む」でこのフォルダを選ぶ
4. ツールバーのアイコンからポップアップ →「デモサイトを開く」

拡張IDは読み込みごとに変わります。コード内にIDは持たせていません。

## 2. 30秒で試す導線

1. デモサイトのパネルで「ログイン（ローカル）」→ ニックネームを入力
2. 「▶ 開始」→ 架空のプロフィールを順に訪問し、カウントが増える
3. 疑似ポータル（ポップアップの「契約ポータル」）で「50にする」→ パネルに戻って「▶ 開始」
   - `無料会員の上限に達しました` ＋ アップセル（`start_at_limit` / `auto_at_limit` / `stop_at_limit`）
4. アップセルの「有料プランに申し込む」→ `決済ページを準備中...` → 疑似 Checkout
5. 「申し込む」→ `trialing` を書き込み → 5秒ポーリング（モックは即時）→ 🎉ウェルカム
6. 「⚙ 設定」が解禁（速度・止める条件・定期リロード）。無料だと `setting_upsell` が出る
7. 疑似ポータルで「解約予約」「past_due」「+7日」「翌0:00へ」を押して状態遷移を確認

## 3. 再現していること（対応表）

| 参照版 v7.9.6 | この実装 |
| --- | --- |
| `subState(subs)` / `isVIP` / `planName` | `lib/plan.js` に同じロジックを移植（trial / canceled / past_due / cancel_at） |
| `customers/{uid}/subscriptions` | `storage.local` の `maaSubs`（同じ形のオブジェクト） |
| `customers/{uid}/setting/godmode` | `maaGodmode`（`isGod`、初回ログイン時に `message` を merge） |
| `customers/{uid}/setting/{site}` | `maaSettings`（既定値は参照版と同一。Tokare の `limit` は固定50） |
| `count`（4アプリ合算） | `maaCount`（1本） |
| 日付監視 → 無料のみ0リセット | `ensureDayReset()`（ローカル日付、VIPは自動リセットなし） |
| Stripe Checkout | `pages/mock-checkout.html`（price / tax / trial / success / cancel の各値を表示） |
| Customer Portal | `pages/mock-portal.html`（解約・再開・カード更新・削除＋テスト操作盤） |
| `fmfmPendingCheckout` 24時間判定 | `maaPendingCheckout` と `maaWelcome` で同じ判定 |
| 5秒×15分の `refreshUser` ポーリング | `scheduleRefreshPolling()`（SW休止で失われる場合はモック完了時の即時反映で補完） |
| `fmfm_events`（50件バッチ） | `maaAnalyticsBatches`（上限50バッチ、`dev/events` で閲覧） |
| 32イベントのホワイトリスト | `lib/events.js`（12キー・80字・小数2桁の整形も同じ） |
| `source` の種別 | `panel_button` / `vip_banner:*` / `setting_upsell` / `guide` / `account_menu` / `past_due_panel` / `start_at_limit` / `stop_at_limit` / `auto_at_limit` / `tokare_tab` / `tokare_tab_limit` |
| 無料50人で停止／VIP無制限 | `SET.freeLimit()` と `getState().atLimit` |
| VIPのみのリセットリンク（実行中は拒否） | `count/reset` とパネルの `↻ リセット` |
| 設定パネルのアップセル／VIP解禁 | `setting_open` → 無料は `setting_upsell`、VIPは設定モーダル |
| ウェルカム（4週バー・🎁3記事） | `welcomeHtml()` / `bonusHtml()` |
| 東カレの人数リセット（v7.9.3） | 同じリセットボタン（VIPのみ有効） |
| 東カレの専用コピー | `✓ 有料プラン（Y/M/Dまで）` / `👑 有料にする` / 上限時 `👑 無制限にする` / `⚠ お支払いを確認` |
| 過去dueの3か所警告 | パネル警告・アカウントボタン・ポータル導線 |
| 解約予定 | `解約済み・Y/M/Dまで使えます` と `契約内容の確認・再開` |

### 再現していないこと（意図的な除外）

- **実サイトの自動操作**。`content/content.js` は4サイトにパネルを表示しますが、アダプタは `supported: false` です。セレクタの実DOM調査と各サービスの利用規約の確認が完了するまで自動化しません。デモサイトの `pages/demo.js` だけが `detect / candidates / act / verify` 相当のループを動かします。
- **Google OAuth / Firebase / Stripe / Cloud Functions**。すべてローカルモックです。Tinder の認証トークンを外部へ送る経路は移植していません。
- **メールアドレスによる特別扱い**（`mozaic` のデバッグ用ぼかし）。プラン判定とは別のデバッグ機能のため省略。
- **Checkout セッションの40回ポーリング**。モックでは決済ページ自体を開くため、URL到着待ちのポーリングは不要です。ボタンの「準備中...」表示だけ再現しています。

## 4. 受入テスト

Node（外部パッケージ不要）:

```bash
cd matchauto
node tests/run-tests.js
```

覆盖: プラン状態機械、無料50人停止、日付リセット（無料のみ）、チェックアウトの初回トライアル判定、ウェルカム1回、解約予約、past_due、godmode、設定バリデーション、イベント整形、`expireAt` +400日、Tokare固定50、実行中リセット拒否。

DOM結合テスト（jsdom）:

```bash
cd matchauto
npm i jsdom            # または NODE_PATH を通す
node tests/dom-test.js
```

覆盖: パネル描画 → ログイン → 訪問ループ → 上限アップセル → 疑似Checkout → ウェルカム → VIP設定保存 → リセット。

実機（Chromium）での確認項目:

- [x] 無料で50人到達 → 停止＋`制限解除まで残り HH:MM:SS`
- [x] 翌0:00（疑似時計）で無料のcountが0に戻る／VIPは戻らない
- [x] トライアル7日 → active（ポータルの「契約を削除」→再チェックアウトで trial 0）
- [x] 解約予約で `解約済み・Y/M/Dまで`
- [x] past_due で警告3か所＋ポータル起動
- [x] `fmfmPendingCheckout` の24時間判定でウェルカム1回
- [x] 設定保存（Tokare の autoLike、Tinder の nope率、Pairs の定期リロード）
- [x] `plan_change {from,to}` がプラン変化時だけ発火

## 5. ファイル構成

```
manifest.json                MV3 / storage権限のみ / 4サイトにパネル配置
background/service-worker.js 状態・課金・上限・設定・計測・メッセージ路由
lib/plan.js                  subState / isVIP / planName / 時刻ヘルパ
lib/settings.js              既定値・バリデーション・無料上限
lib/events.js                32イベント・ペイロード整形
shared/panel.js              パネル・モーダル・実行ループ
shared/ui.css                共通スタイル
content/content.js           実サイト用（パネルのみ・自動操作なし）
pages/demo.html|js           架空マッチングサイト（60プロフィール）
pages/popup.html|js          ライブ状態のポップアップ
pages/options.html|js        6ステップのガイド
pages/mock-checkout.html|js  疑似 Stripe Checkout
pages/mock-portal.html|js    疑似ポータル＋テスト操作盤
tests/                       受入テスト（Node / jsdom）
```

## 6. 注意

- 対象サービスの自動巡回・自動スワイプは、各サービスの利用規約で禁止されている場合があります。この拡張は実サイトを操作しません。実装する場合は対象アカウントでのDOM調査と、利用規約・法律面の確認を別途行ってください。
- 文言の一部は分析資料の機能ラベルをそのまま使っています（挙動の照合のため）。公開・配布時は独自の文言へ差し替えてください。ブランド名・画像・フォントは含めていません。
- `isCancancelAtPeriodEnd` という綴りは参照版の user オブジェクトに合わせた意図的なものです。
