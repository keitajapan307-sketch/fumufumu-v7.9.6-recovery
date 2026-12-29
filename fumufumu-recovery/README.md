# ふむふむ君 v7.9.6 — ソース復元パッケージ

失われたソースコードの復元を目的に、手元の配布バンドル（`7.9.6_0.zip`）を次の3層に整理しました。

| 層 | 内容 | 性質 |
| --- | --- | --- |
| `dist/` | 配布ファイルをそのまま再パッケージ（manifest の `update_url` のみ削除） | **動作は完全に同一** |
| `src-recovered/` | バンドルを整形した可読コード＋機能マップ＋定数 | 読解・修正用（再ビルドでは同一にならない） |
| `reference-rebuild/` | 挙動を独自設計で再構成した参考実装（v1.1.0） | 学習・差し替え用（UIは独自） |

## 読み込み方

1. Chrome の `chrome://extensions` を開く
2. ストア版の「ふむふむ君」が残っている場合は**先に削除**する（manifest の `key` が同じため拡張IDが衝突します）
3. 「デベロッパーモード」を有効にし、「パッケージ化されていない拡張機能を読み込む」で `dist/` を選ぶ

`dist/` は `key` を残しているため、拡張IDはストア版と同じ `lbcclnedcbmomnihgophjinmkikiidkf` になります。Google OAuth のリダイレクトURIはこのIDに紐づくため、IDを維持することがログイン復旧の条件です。`update_url` はストアによる上書きを防ぐため削除しています。

## 重要なセキュリティ注意

`content-scripts/content.js` は Tinder の `localStorage` から `TinderWeb/APIToken` と `TinderWeb/uuid` を読み取り、`F-AUTH-TOKEN` / `F-DEVICE-ID` として Cloud Functions (`tinder_message`) へ送信します（`src-recovered/content.pretty.js` L12663 付近）。これは利用者の認証トークンを外部へ送る経路です。

- 復元しただけではこの経路が残ります。
- 配布・再リリース前に無効化を推奨します。`tools/disable_tinder_relay.py` はバックグラウンドの許可リストを空にし、送信をブロックした `dist-safe/` を生成します（同梱済み）。
- `reference-rebuild/` ではこの経路を実装していません。

詳細は `docs/SECURITY.md`。

## バックエンド

`dist/` は原本どおり Firebase / Stripe / Cloud Functions に接続します。接続に必要な公開設定は `src-recovered/constants.json` に抽出済みです。Secret（Stripeシークレット、Firebase Admin、Cloud Functions の実装）は配布物に含まれないため、既存のバックエンド資産が必要です。契約内容は `docs/BACKEND_CONTRACT.md`。

## 検証

- 配布ZIPとのファイル哈希照合: `python3 tools/verify_original.py ../upload/7.9.6_0.zip dist`
  - 結果: 33ファイル一致、`manifest.json` のみ意図どおり変更（`update_url` 削除）
- バンドル構文検査: `node --check dist/background.js` など
- Chromium 読み込み確認:
  - 拡張IDがストア版と同一（`lbcclnedcbmomnihgophjinmkikiidkf`）になることを確認
  - Popup / Options が描画され、コンソールエラーなし
- `dist-safe/` は `tools/disable_tinder_relay.py` で生成済み（fetch許可リストを空にし、トークン送信をブロック）
- 実サイト（Pairs / with / Tinder / 東カレ）の自動巡回は未検証。アカウントと利用規約の確認後に1サイトずつ検証する。

## 権利

`dist/` と `src-recovered/` には、提供いただいた配布物のコード・CSS・画像・フォント・文言がそのまま含まれます。これらを再配布する場合は、自社で権利を保有していることを確認してください。
