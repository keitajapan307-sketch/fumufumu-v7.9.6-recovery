# ソース復元マップ（v7.9.6）

配布バンドルを整形（js-beautify）し、機能ごとの位置を示したものです。**元の Vue SFC / 開発ソースは含まれていません**。変数名は圧縮名のままです。行番号は `*.pretty.js` の行番号です。

## background.pretty.js（329 KB）

| 機能 | 位置 | メモ |
| --- | --- | --- |
| Firebase 初期化 | L7939–L7948 | `apiKey` / `projectId` / `appId` など |
| OAuth ワーカー | L7948 | `https://fmfm-oauth2.chrome-ex.workers.dev` |
| サブスク状態 `iu(subs)` | L8055 | `cancel_at_period_end` / `cancel_at` / `past_due` |
| godmode 参照 | L8206 | `customers/{uid}/setting/godmode` の `isGod` |
| イベントホワイトリスト | L8081 | 32イベント（ドット区切り文字列） |
| ペイロード整形 | L8081 直後 | 12キー / 80字 / 小数2桁 |
| `fmfm_events` 書き込み | L8171 | 50件バッチ |
| Checkout `ed()` | L8316–L8390 | price / tax / trial / 40回ポーリング |
| 返却URLサニタイズ | L8320 | 許可ホスト4件 |
| ポータル `td()` | L8394 | `createPortalLink` |
| Tinder メッセージ許可リスト | L8416 | `tinder_message` のみ許可 |
| メッセージルータ | L8500 | `chrome.runtime.onMessage` |

## content.pretty.js（591 KB）

| 機能 | 位置 | メモ |
| --- | --- | --- |
| 設定の既定値 | L9330–L9440 | Pairs / With / Tinder / Tokare |
| ストレージ ラッパ | L9021 | `chrome.storage.local` |
| カウント `countup` | L9102 | 4アプリ合算 |
| サービス判定 `hg` | L13305 | ホスト名 → Pairs/With/Tinder/Tokare |
| Tinder トークンリレー | L12663 | `TinderWeb/APIToken` を外部送信（要注意） |
| メッセージ定義 | L11835 | `reachFreeLimit` など |
| アップセル | L11366 | `fmfm-upsell` |
| 設定パネル | L11449 | 速度・停止条件・リロード・自動いいね |
| 設定保存 | L11536 | `setting_save` のペイロード |
| ウェルカム | L13801 | `purchase_welcome_view` |
| 特典 | L13979 | `bonus_box_open` / `bonus_note_click` |
| パネル | L14318 | `fmfmstatus` / 残り時間 |
| 上限判定 | L12276, L12557, L12808 | `hasReachedToLimit` |
| 無料上限メッセージ | L11836 | `無料会員の上限に達しました` |

## chunks

| ファイル | 役割 |
| --- | --- |
| `chunks/fonts.pretty.js` | 共通ランタイム・UI処理・フォント |
| `chunks/popup.pretty.js` | ツールバーPopup |
| `chunks/options.pretty.js` | 設定・ガイド・アカウント |

## CSS

| ファイル | 役割 |
| --- | --- |
| `content.pretty.css` | サイト内パネル・アップセル・設定・ウェルカム |
| `popup.pretty.css` | Popup |
| `options.pretty.css` | 設定・ガイド |
| `fonts.pretty.css` | LINE Seed JP の読み込み |

## 復元の限界

- 元の `.vue` / `.ts` / `vite.config` / ソースマップは配布物に含まれていないため、**元のソースコードそのものは復元できません**。
- 整形コードは「読める形にした配布物」であり、ビルドし直すと同一バンドルにはなりません。
- 動作を完全に同一に保つ唯一の方法は、`dist/` の配布ファイルをそのまま読み込むことです。
- `reference-rebuild/` は挙動を独自設計で再構成した参考実装です（UIは独自、実サイト自動操作は未実装）。
