# fuckinmethod

[![npm version](https://img.shields.io/npm/v/fuckinmethod.svg)](https://www.npmjs.com/package/fuckinmethod)
[![npm downloads](https://img.shields.io/npm/dm/fuckinmethod.svg)](https://www.npmjs.com/package/fuckinmethod)
[![types](https://img.shields.io/npm/types/fuckinmethod.svg)](https://www.npmjs.com/package/fuckinmethod)
[![node](https://img.shields.io/node/v/fuckinmethod.svg)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/fuckinmethod.svg)](./LICENSE)

> Provides some fuckin' methods.

**English** | [日本語](./README-ja.md)

A joke package. It gives you `print`, `puts`, `var_dump`, `Println`, `printf`, and friends —
each one reproducing the quirks of how that language actually renders values to the terminal.

Ships as both **ESM** and **CommonJS**, with full TypeScript types.

## Install

```sh
npm install fuckinmethod
```

## Usage

Import the language you want from its subpath — this is the recommended style
(only what you use gets bundled):

```ts
import { print } from "fuckinmethod/python";
import { puts, p } from "fuckinmethod/ruby";

print("hello", "world");   // hello world
puts([1, 2, 3]);           // 1\n2\n3
```

CommonJS works the same way:

```js
const { print } = require("fuckinmethod/python");
const { printf } = require("fuckinmethod/c");

print("hello", "world");
printf("%5.2f\n", 3.14159); //  3.14
```

### Prefer a single import?

You can still grab every language as a namespace from the package root:

```ts
import { python, ruby, php, go, c } from "fuckinmethod";

python.print("hello", "world");        // hello world
ruby.puts([1, 2, 3]);                  // 1\n2\n3
php.var_dump("hi");                    // string(2) "hi"
go.Printf("%d items\n", 3);            // 3 items
c.printf("%5.2f\n", 3.14159);          //  3.14
```

## Supported languages

| Subpath                | Functions                                  |
| ---------------------- | ------------------------------------------ |
| `fuckinmethod/python`  | `print`, `pprint`, `pformat`, `str`, `repr` |
| `fuckinmethod/ruby`    | `puts`, `print`, `p`, `pp`, `printf`, `sprintf`/`format`, `warn`, `putc`, `toS`, `inspect` |
| `fuckinmethod/php`     | `echo`, `print`, `printf`, `sprintf`, `vprintf`, `vsprintf`, `print_r`, `var_dump`, `var_export` |
| `fuckinmethod/go`      | `Print`, `Println`, `Printf`, `Sprint`, `Sprintln`, `Sprintf`, `Fprint`, `Fprintln`, `Fprintf` |
| `fuckinmethod/c`       | `printf`, `fprintf`, `sprintf`, `snprintf`, `puts`, `fputs`, `putchar`, `fputc`, `perror` |

Functions that write to a stream take a stream argument or option: Python `print(…, { file: "stderr" })`,
Go `Fprintln(go.Stderr, …)`, C `fprintf(c.stderr, …)`. Ruby's `warn` and C's `perror` go to stderr.

## Constants

Each language also exports the names it spells differently from plain JS
(things JS already has — `true`, `false`, `null`, `NaN`, `Infinity` — are not redefined):

| Subpath                | Constants                                  |
| ---------------------- | ------------------------------------------ |
| `fuckinmethod/python`  | `True`, `False`, `None`, `Ellipsis`, `math.nan` / `math.inf` |
| `fuckinmethod/ruby`    | `nil`, `end`, `_`, `Float.NAN` / `Float.INFINITY` |
| `fuckinmethod/php`     | `NAN`, `INF`, `PHP_EOL`                    |
| `fuckinmethod/go`      | `nil`, `_`, `math.NaN()` / `math.Inf(sign)` |
| `fuckinmethod/c`       | `NULL`, `EOF`, `NAN`, `INFINITY`           |

Yes, you can import Ruby's `end` and close your blocks in style:

```ts
import { puts, nil, end } from "fuckinmethod/ruby";

if (nil === null) {
  puts("nil is null");
}
end;
```

### The quirks it reproduces

- **Python** — `True` / `False` / `None`, lists as `[1, 'a', True]`, dicts as `{'a': 1}`,
  and `print(..., { sep, end })` keyword-style options.
- **Ruby** — `puts` flattens arrays one-element-per-line and won't double a trailing newline;
  `p` prints the `inspect` form (`"hi"`, `nil`) and returns its argument.
- **PHP** — `echo true` prints `1`, `echo false` prints nothing; `var_dump` reports byte
  lengths (`string(2) "hi"`); `print_r` reproduces the indented `Array ( … )` layout.
- **Go** — `fmt.Print` only inserts a space when neither neighbour is a string; slices print
  as `[1 2 3]`, maps as `map[a:1 b:2]`, nil as `<nil>`.
- **C** — `printf` supports `%d %i %u %o %x %X %b %f %e %g %s %c`, flags `-+ 0#`, width and
  precision (including `*`); `puts` always appends `\n`.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to file an issue,
open a pull request, and set up the project locally. Requires Node.js >= 18.

## License

MIT © otoneko.
