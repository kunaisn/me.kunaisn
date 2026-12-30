# me.kunaisn

Astro の静的サイト。Firebase Hosting で `me.kunaisn.net` に公開する。
README は友人や採用担当者向け。短く保ち、開発の方針はこのファイルに書く。
どちらにも「準備中」「最近」「予定」のような、時間がたつと古くなることは書かない。

## 記録（`src/content/log/*.md`）

- 項目は `src/content.config.ts` を参照。`url` あり＝外部記事、本文あり＝サイト内の記事、どちらもなし＝ひとこと
- `tag` は必ず1つ。使える語は `src/content.config.ts` にあり、増やすときは2文字くらいにする
- `draft: true` でもリポジトリでは読める。見せたくない下書きはコミットしない

## 依存パッケージ

- pnpm だけを使う。安全設定は `pnpm-workspace.yaml`。緩めるときは必ず確認を取る
- pnpm 本体や Firebase CLI も、公開から7日たった版を選ぶ
- 急ぎの脆弱性修正だけ `minimumReleaseAgeExclude` に `名前@版` を足し、7日後に消す
