# 復元レポート

対象: `7.9.6_0.zip`（1,792,986 bytes / SHA-256 `d5cdc3f1467d3c10439c93427a028f040d865dfa465f68786ebec2e8f2d9a9ac`）
分析日: 2026-12-28 JST

## 1. 結論

| 項目 | 結果 |
| --- | --- |
| 動作の完全再現 | 可能。`dist/` は配布ファイルをそのまま使う |
| 元のソース（Vue SFC / TypeScript / ビルド設定） | **復元不可**。配布物にソースマップ・開発ソースが含まれない |
| 可読化 | `src-recovered/` に整形済みコードと機能マップを用意 |
| バックエンド | クライアント側の接続コードは復元済み。サーバー実装は配布物に不存在 |
| 自動巡回（4サイト） | `dist/` に原本の実装がそのまま含まれる。現行DOMでの動作保証は別途検証が必要 |

## 2. dist/ の扱い

- 配布物の34ファイルをそのまま収録。
- 変更は `manifest.json` の `update_url` 削除のみ。ストアによる自動更新で復元版が上書きされるのを防ぐため。
- `key` は残しているため、拡張IDはストア版と同一（`lbcclnedcbmomnihgophjinmkikiidkf`）。OAuth のリダイレクトURIがこのIDに紐づくため。
- `_metadata/` もそのまま収録（unpacked 読み込みでは未使用）。

## 3. src-recovered/ の内容

- `background.pretty.js`（329 KB）: 認証、契約、設定、計測、メッセージ路由、fetch プロキシ。
- `content.pretty.js`（591 KB）: サイト内UI、4サービスのストア、巡回・スワイプ処理、上限制御。
- `chunks/*.pretty.js`: popup / options / 共通ランタイム。
- `*.pretty.css`: サイト内パネル、popup、options、フォント。
- `constants.json`: Firebase / OAuth / Stripe / Firestore / Cloud Functions / イベント / 上限の定数。
- `MODULE_MAP.md`: 機能と行番号の対応表。

### 復元の限界

- 変数名は圧縮名のまま。元の命名は不明。
- Vue の単一ファイルコンポーネント境界は、レンダー関数の構造から推定できる程度。
- 整形コードをビルドし直しても、同一のバンドルにはならない（モジュール順序・圧縮・ハッシュが変わるため）。
- 動作の完全一致が必要な場合は `dist/` を使う。

## 4. reference-rebuild/ の位置づけ

独自設計による参考実装（v1.1.0）。課金・上限・設定・計測の挙動は再現しているが、UIは独自で、実サイトの自動操作は意図的に未実装。原本の保守には `dist/` と `src-recovered/` を使う。

## 5. 検証結果

- 配布ZIPの全ファイルのSHA-256を `dist/` と照合（`manifest.json` を除き一致）。
- `node --check` で主なJSの構文を確認。
- Chromium（Playwright）で `dist/` を unpacked 読み込みし、Service Worker の起動と popup / options の描画を確認。
- 実サイト（Pairs / with / Tinder / 東カレ）での自動巡回は、アカウントと利用規約の確認ができないため未検証。v7.9.6 リリース後のDOM変更でセレクタが無効になっている可能性がある。

## 6. 推奨 next step

1. `dist/` を隔離プロファイルで読み込み、ログイン → 無料上限 → 設定 → ポータルを手動確認。
2. Tinder トークンリレーを `tools/disable_tinder_relay.py` で無効化した版を作る。
3. 実サイトの自動巡回は、テストアカウントと各サービスの利用規約確認のうえで1サイトずつ検証する。
4. 保守を続けるなら、`src-recovered/` の機能マップをベースに、新規ソースツリー（Vue 3 + Vite）へ段階移行する。
