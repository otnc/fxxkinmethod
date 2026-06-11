# fxxkinmethod

[![npm version](https://img.shields.io/npm/v/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![npm downloads](https://img.shields.io/npm/dm/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![types](https://img.shields.io/npm/types/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![node](https://img.shields.io/node/v/fxxkinmethod.svg)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/fxxkinmethod.svg)](./LICENSE)

> いくつかのふざけたメソッドを提供します。

[English](./README.md) | **日本語**

ジョークパッケージです。`print`・`puts`・`var_dump`・`Println`・`printf` などを提供し、
それぞれの言語が値を端末にどう出力するかという「クセ」まで再現します。

**ESM** と **CommonJS** の両方に対応し、TypeScript の型定義も同梱しています。

## インストール

```sh
npm install fxxkinmethod
```

## 使い方

使いたい言語をサブパスから import するのが推奨スタイルです（使った分だけがバンドルされます）:

```ts
import { print } from "fxxkinmethod/python";
import { puts, p } from "fxxkinmethod/ruby";

print("hello", "world");   // hello world
puts([1, 2, 3]);           // 1\n2\n3
```

CommonJS でも同じように使えます:

```js
const { print } = require("fxxkinmethod/python");
const { printf } = require("fxxkinmethod/c");

print("hello", "world");
printf("%5.2f\n", 3.14159); //  3.14
```

### まとめて import したい場合

パッケージのルートから、各言語を名前空間オブジェクトとして取得することもできます:

```ts
import { python, ruby, php, go, c } from "fxxkinmethod";

python.print("hello", "world");        // hello world
ruby.puts([1, 2, 3]);                  // 1\n2\n3
php.var_dump("hi");                    // string(2) "hi"
go.Printf("%d items\n", 3);            // 3 items
c.printf("%5.2f\n", 3.14159);          //  3.14
```

## 対応言語

| サブパス               | 関数                                       |
| ---------------------- | ------------------------------------------ |
| `fxxkinmethod/python`  | `print`, `pprint`, `pformat`, `str`, `repr` |
| `fxxkinmethod/ruby`    | `puts`, `print`, `p`, `pp`, `printf`, `sprintf`/`format`, `warn`, `putc`, `toS`, `inspect` |
| `fxxkinmethod/php`     | `echo`, `print`, `printf`, `sprintf`, `vprintf`, `vsprintf`, `print_r`, `var_dump`, `var_export` |
| `fxxkinmethod/go`      | `Print`, `Println`, `Printf`, `Sprint`, `Sprintln`, `Sprintf`, `Fprint`, `Fprintln`, `Fprintf` |
| `fxxkinmethod/c`       | `printf`, `fprintf`, `sprintf`, `snprintf`, `puts`, `fputs`, `putchar`, `fputc`, `perror` |

stream に書き込む関数は stream 引数／オプションを取ります: Python は `print(…, { file: "stderr" })`、
Go は `Fprintln(go.Stderr, …)`、C は `fprintf(c.stderr, …)`。Ruby の `warn` と C の `perror` は stderr に出力します。

## 定数

各言語は、JS と綴りが異なる定数もエクスポートします
（`true`・`false`・`null`・`NaN`・`Infinity` など JS に既にあるものは再定義しません）:

| サブパス               | 定数                                       |
| ---------------------- | ------------------------------------------ |
| `fxxkinmethod/python`  | `True`, `False`, `None`, `Ellipsis`, `math.nan` / `math.inf` |
| `fxxkinmethod/ruby`    | `nil`, `end`, `_`, `Float.NAN` / `Float.INFINITY` |
| `fxxkinmethod/php`     | `NAN`, `INF`, `PHP_EOL`                    |
| `fxxkinmethod/go`      | `nil`, `_`, `math.NaN()` / `math.Inf(sign)` |
| `fxxkinmethod/c`       | `NULL`, `EOF`, `NAN`, `INFINITY`           |

そう、Ruby の `end` を import してブロックをきっちり閉じられます:

```ts
import { puts, nil, end } from "fxxkinmethod/ruby";

if (nil === null) {
  puts("nil is null");
}
end;
```

### 再現しているクセ

- **Python** — `True` / `False` / `None`、リストは `[1, 'a', True]`、辞書は `{'a': 1}`。
  `print(..., { sep, end })` のキーワード引数スタイルにも対応。
- **Ruby** — `puts` は配列を 1 要素 1 行にフラット化し、末尾の改行を二重にしません。
  `p` は `inspect` 形式（`"hi"`, `nil`）を出力し、引数をそのまま返します。
- **PHP** — `echo true` は `1`、`echo false` は何も出力しません。`var_dump` はバイト長を表示し
  （`string(2) "hi"`）、`print_r` はインデントされた `Array ( … )` のレイアウトを再現します。
- **Go** — `fmt.Print` は前後の両方が文字列でないときだけ空白を挿入します。スライスは `[1 2 3]`、
  マップは `map[a:1 b:2]`、nil は `<nil>` と出力します。
- **C** — `printf` は `%d %i %u %o %x %X %b %f %e %g %s %c`、フラグ `-+ 0#`、幅・精度
  （`*` 指定を含む）に対応。`puts` は常に `\n` を付けます。

## コントリビュート

コントリビューション歓迎です！ Issue の立て方・プルリクエストの送り方・ローカル開発のセットアップは
[CONTRIBUTING-ja.md](./CONTRIBUTING-ja.md) を参照してください。Node.js 18 以上が必要です。

## ライセンス

MIT © otoneko.
