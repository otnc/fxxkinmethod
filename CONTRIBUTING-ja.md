# コントリビューションガイド

[English](./CONTRIBUTING.md) | **日本語**

コントリビューション歓迎です！ ぜひ力を貸してください。
次のような形で貢献できます。

- **Issue を立てる** — 新しい言語・関数の提案、バグ報告。
- **プルリクエスト** — バグ・タイポの修正、言語の追加、リファクタリング。
- **シェア** — ブログや X などで `fuckinmethod` について書く。
- **使ってみる** — 自分のプロジェクトで試して、感想を教えてください。

> [!NOTE]
>
> これはジョークパッケージです。他言語が値をコンソールにどう出力するかを再現します。
> 再現の正確さは歓迎しますが、まずは楽しむことが第一です。ライブラリの楽しさを損なったり、
> 大幅に重くしたりする提案は採用されないことがあります。とはいえ心配しないでください。
> `fuckinmethod` はしっかりテストされ、コントリビューターによって磨かれています。
> 小さく、忠実で、ちょっとだけ呪われた感じを保てるよう努めます。

## 依存関係のインストール

このプロジェクトは **npm** を使い、**Node.js 18 以上** が必要です。

```sh
npm install
```

## 依存関係の更新

依存を更新するときは、次の 2 点に気をつけてください。

- peer 依存を壊さない — クリーンな `npm install` が `ERESOLVE` / peer 警告なしで
  完了すること。
- Node 18 サポートを落とさない（このパッケージは `engines.node >= 18` を対象にしています）。

その上で、コミット前に下記のチェックを実行してください。

## 開発用スクリプト

`check` / `fix` のショートカットですべてを一括実行できます。残りは個別ステップです。
いずれも `./src/**` を対象にします。

```sh
npm run check         # typecheck + format:check + lint:check + test
npm run fix           # 自動修正: format + lint:fix

npm run typecheck     # tsc で型チェック（出力なし）
npm test              # テスト実行（vitest）
npm run test:watch    # ウォッチモードでテスト
npm run lint:check    # ESLint で lint
npm run lint:fix      # lint して自動修正
npm run format        # Prettier で整形
npm run format:check  # 整形チェック（書き込みなし）
npm run build         # tsup で dist/ にバンドル（cjs + esm + d.ts）
```

## プルリクエスト

PR を出す前に、すべてが通ることを確認してください。

```sh
npm run check
```

（`npm publish` 時は `prepublishOnly` で同じチェックとビルドが実行されます。）

挙動を変更した場合は、テストの追加・更新をお願いします。各言語は `src/languages/` に
あり、対応する `*.test.ts` がセットになっています。

## 言語を追加する

各言語は独立したモジュールです。たとえば `perl` を追加する場合:

1. `src/languages/perl.ts` を作成し、個別の関数 **と** `perl` 名前空間オブジェクトを
   エクスポートします（[`src/languages/c.ts`](./src/languages/c.ts) などの既存モジュールに倣ってください）。
2. `src/languages/perl.test.ts` を追加します。
3. [`src/index.ts`](./src/index.ts) に登録します（re-export し、`languages` に追加）。
4. [`tsup.config.ts`](./tsup.config.ts) にエントリを、[`package.json`](./package.json) の
   `exports` にサブパスを追加し、ESM/CJS の両方で
   `import { say } from "fuckinmethod/perl"` が使えるようにします。
5. 独自実装ではなく、`src/internal/` の共有ヘルパ（`stdout` / `stderr`、C 形式の
   `sprintf`）を再利用してください。

## バグ報告

Issue を立てて、次を含めてください。

- どの言語 / 関数か
- どう呼び出したかの短いスニペット
- 得られた出力と、実際の言語の出力との違い

再現が実際の言語の挙動に近いほど、`fuckinmethod` を素早く合わせられます。
