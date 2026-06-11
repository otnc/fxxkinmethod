# fxxkinmethod

[![npm version](https://img.shields.io/npm/v/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![npm downloads](https://img.shields.io/npm/dm/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![types](https://img.shields.io/npm/types/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![node](https://img.shields.io/node/v/fxxkinmethod.svg)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/fxxkinmethod.svg)](./LICENSE)

> Provides some fxxkin' methods.

**English** | [譌･譛ｬ隱枉(./README-ja.md)

A joke package. It gives you `print`, `puts`, `var_dump`, `Println`, `printf`, and friends 窶・each one reproducing the quirks of how that language actually renders values to the terminal.

Ships as both **ESM** and **CommonJS**, with full TypeScript types.

## Install

```sh
npm install fxxkinmethod
```

## Usage

Import the language you want from its subpath 窶・this is the recommended style
(only what you use gets bundled):

```ts
import { print } from "fxxkinmethod/python";
import { puts, p } from "fxxkinmethod/ruby";

print("hello", "world");   // hello world
puts([1, 2, 3]);           // 1\n2\n3
```

CommonJS works the same way:

```js
const { print } = require("fxxkinmethod/python");
const { printf } = require("fxxkinmethod/c");

print("hello", "world");
printf("%5.2f\n", 3.14159); //  3.14
```

### Prefer a single import?

You can still grab every language as a namespace from the package root:

```ts
import { python, ruby, php, go, c } from "fxxkinmethod";

python.print("hello", "world");        // hello world
ruby.puts([1, 2, 3]);                  // 1\n2\n3
php.var_dump("hi");                    // string(2) "hi"
go.Printf("%d items\n", 3);            // 3 items
c.printf("%5.2f\n", 3.14159);          //  3.14
```

## Supported languages

| Subpath                | Functions                                  |
| ---------------------- | ------------------------------------------ |
| `fxxkinmethod/python`  | `print`, `pprint`, `pformat`, `str`, `repr` |
| `fxxkinmethod/ruby`    | `puts`, `print`, `p`, `pp`, `printf`, `sprintf`/`format`, `warn`, `putc`, `toS`, `inspect` |
| `fxxkinmethod/php`     | `echo`, `print`, `printf`, `sprintf`, `vprintf`, `vsprintf`, `print_r`, `var_dump`, `var_export` |
| `fxxkinmethod/go`      | `Print`, `Println`, `Printf`, `Sprint`, `Sprintln`, `Sprintf`, `Fprint`, `Fprintln`, `Fprintf` |
| `fxxkinmethod/c`       | `printf`, `fprintf`, `sprintf`, `snprintf`, `puts`, `fputs`, `putchar`, `fputc`, `perror` |

Functions that write to a stream take a stream argument or option: Python `print(窶ｦ, { file: "stderr" })`,
Go `Fprintln(go.Stderr, 窶ｦ)`, C `fprintf(c.stderr, 窶ｦ)`. Ruby's `warn` and C's `perror` go to stderr.

## Constants

Each language also exports the names it spells differently from plain JS
(things JS already has 窶・`true`, `false`, `null`, `NaN`, `Infinity` 窶・are not redefined):

| Subpath                | Constants                                  |
| ---------------------- | ------------------------------------------ |
| `fxxkinmethod/python`  | `True`, `False`, `None`, `Ellipsis`, `math.nan` / `math.inf` |
| `fxxkinmethod/ruby`    | `nil`, `end`, `_`, `Float.NAN` / `Float.INFINITY` |
| `fxxkinmethod/php`     | `NAN`, `INF`, `PHP_EOL`                    |
| `fxxkinmethod/go`      | `nil`, `_`, `math.NaN()` / `math.Inf(sign)` |
| `fxxkinmethod/c`       | `NULL`, `EOF`, `NAN`, `INFINITY`           |

Yes, you can import Ruby's `end` and close your blocks in style:

```ts
import { puts, nil, end } from "fxxkinmethod/ruby";

if (nil === null) {
  puts("nil is null");
}
end;
```

### The quirks it reproduces

- **Python** 窶・`True` / `False` / `None`, lists as `[1, 'a', True]`, dicts as `{'a': 1}`,
  and `print(..., { sep, end })` keyword-style options.
- **Ruby** 窶・`puts` flattens arrays one-element-per-line and won't double a trailing newline;
  `p` prints the `inspect` form (`"hi"`, `nil`) and returns its argument.
- **PHP** 窶・`echo true` prints `1`, `echo false` prints nothing; `var_dump` reports byte
  lengths (`string(2) "hi"`); `print_r` reproduces the indented `Array ( 窶ｦ )` layout.
- **Go** 窶・`fmt.Print` only inserts a space when neither neighbour is a string; slices print
  as `[1 2 3]`, maps as `map[a:1 b:2]`, nil as `<nil>`.
- **C** 窶・`printf` supports `%d %i %u %o %x %X %b %f %e %g %s %c`, flags `-+ 0#`, width and
  precision (including `*`); `puts` always appends `\n`.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to file an issue,
open a pull request, and set up the project locally. Requires Node.js >= 18.

## License

MIT ﾂｩ otoneko.
