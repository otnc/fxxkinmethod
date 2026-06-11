# fxxkinmethod

[![npm version](https://img.shields.io/npm/v/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![npm downloads](https://img.shields.io/npm/dm/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![types](https://img.shields.io/npm/types/fxxkinmethod.svg)](https://www.npmjs.com/package/fxxkinmethod)
[![node](https://img.shields.io/node/v/fxxkinmethod.svg)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/fxxkinmethod.svg)](./LICENSE)

> 縺・￥縺､縺九・縺ｵ縺悶￠縺溘Γ繧ｽ繝・ラ繧呈署萓帙＠縺ｾ縺吶・
[English](./README.md) | **譌･譛ｬ隱・*

繧ｸ繝ｧ繝ｼ繧ｯ繝代ャ繧ｱ繝ｼ繧ｸ縺ｧ縺吶Ａprint`繝ｻ`puts`繝ｻ`var_dump`繝ｻ`Println`繝ｻ`printf` 縺ｪ縺ｩ繧呈署萓帙＠縲・縺昴ｌ縺槭ｌ縺ｮ險隱槭′蛟､繧堤ｫｯ譛ｫ縺ｫ縺ｩ縺・・蜉帙☆繧九°縺ｨ縺・≧縲後け繧ｻ縲阪∪縺ｧ蜀咲樟縺励∪縺吶・
**ESM** 縺ｨ **CommonJS** 縺ｮ荳｡譁ｹ縺ｫ蟇ｾ蠢懊＠縲ゝypeScript 縺ｮ蝙句ｮ夂ｾｩ繧ょ酔譴ｱ縺励※縺・∪縺吶・
## 繧､繝ｳ繧ｹ繝医・繝ｫ

```sh
npm install fxxkinmethod
```

## 菴ｿ縺・婿

菴ｿ縺・◆縺・ｨ隱槭ｒ繧ｵ繝悶ヱ繧ｹ縺九ｉ import 縺吶ｋ縺ｮ縺梧耳螂ｨ繧ｹ繧ｿ繧､繝ｫ縺ｧ縺呻ｼ井ｽｿ縺｣縺溷・縺縺代′繝舌Φ繝峨Ν縺輔ｌ縺ｾ縺呻ｼ・

```ts
import { print } from "fxxkinmethod/python";
import { puts, p } from "fxxkinmethod/ruby";

print("hello", "world");   // hello world
puts([1, 2, 3]);           // 1\n2\n3
```

CommonJS 縺ｧ繧ょ酔縺倥ｈ縺・↓菴ｿ縺医∪縺・

```js
const { print } = require("fxxkinmethod/python");
const { printf } = require("fxxkinmethod/c");

print("hello", "world");
printf("%5.2f\n", 3.14159); //  3.14
```

### 縺ｾ縺ｨ繧√※ import 縺励◆縺・ｴ蜷・
繝代ャ繧ｱ繝ｼ繧ｸ縺ｮ繝ｫ繝ｼ繝医°繧峨∝推險隱槭ｒ蜷榊燕遨ｺ髢薙が繝悶ず繧ｧ繧ｯ繝医→縺励※蜿門ｾ励☆繧九％縺ｨ繧ゅ〒縺阪∪縺・

```ts
import { python, ruby, php, go, c } from "fxxkinmethod";

python.print("hello", "world");        // hello world
ruby.puts([1, 2, 3]);                  // 1\n2\n3
php.var_dump("hi");                    // string(2) "hi"
go.Printf("%d items\n", 3);            // 3 items
c.printf("%5.2f\n", 3.14159);          //  3.14
```

## 蟇ｾ蠢懆ｨ隱・
| 繧ｵ繝悶ヱ繧ｹ               | 髢｢謨ｰ                                       |
| ---------------------- | ------------------------------------------ |
| `fxxkinmethod/python`  | `print`, `pprint`, `pformat`, `str`, `repr` |
| `fxxkinmethod/ruby`    | `puts`, `print`, `p`, `pp`, `printf`, `sprintf`/`format`, `warn`, `putc`, `toS`, `inspect` |
| `fxxkinmethod/php`     | `echo`, `print`, `printf`, `sprintf`, `vprintf`, `vsprintf`, `print_r`, `var_dump`, `var_export` |
| `fxxkinmethod/go`      | `Print`, `Println`, `Printf`, `Sprint`, `Sprintln`, `Sprintf`, `Fprint`, `Fprintln`, `Fprintf` |
| `fxxkinmethod/c`       | `printf`, `fprintf`, `sprintf`, `snprintf`, `puts`, `fputs`, `putchar`, `fputc`, `perror` |

stream 縺ｫ譖ｸ縺崎ｾｼ繧髢｢謨ｰ縺ｯ stream 蠑墓焚・上が繝励す繝ｧ繝ｳ繧貞叙繧翫∪縺・ Python 縺ｯ `print(窶ｦ, { file: "stderr" })`縲・Go 縺ｯ `Fprintln(go.Stderr, 窶ｦ)`縲， 縺ｯ `fprintf(c.stderr, 窶ｦ)`縲３uby 縺ｮ `warn` 縺ｨ C 縺ｮ `perror` 縺ｯ stderr 縺ｫ蜃ｺ蜉帙＠縺ｾ縺吶・
## 螳壽焚

蜷・ｨ隱槭・縲゛S 縺ｨ邯ｴ繧翫′逡ｰ縺ｪ繧句ｮ壽焚繧ゅお繧ｯ繧ｹ繝昴・繝医＠縺ｾ縺・・・true`繝ｻ`false`繝ｻ`null`繝ｻ`NaN`繝ｻ`Infinity` 縺ｪ縺ｩ JS 縺ｫ譌｢縺ｫ縺ゅｋ繧ゅ・縺ｯ蜀榊ｮ夂ｾｩ縺励∪縺帙ｓ・・

| 繧ｵ繝悶ヱ繧ｹ               | 螳壽焚                                       |
| ---------------------- | ------------------------------------------ |
| `fxxkinmethod/python`  | `True`, `False`, `None`, `Ellipsis`, `math.nan` / `math.inf` |
| `fxxkinmethod/ruby`    | `nil`, `end`, `_`, `Float.NAN` / `Float.INFINITY` |
| `fxxkinmethod/php`     | `NAN`, `INF`, `PHP_EOL`                    |
| `fxxkinmethod/go`      | `nil`, `_`, `math.NaN()` / `math.Inf(sign)` |
| `fxxkinmethod/c`       | `NULL`, `EOF`, `NAN`, `INFINITY`           |

縺昴≧縲ヽuby 縺ｮ `end` 繧・import 縺励※繝悶Ο繝・け繧偵″縺｣縺｡繧企哩縺倥ｉ繧後∪縺・

```ts
import { puts, nil, end } from "fxxkinmethod/ruby";

if (nil === null) {
  puts("nil is null");
}
end;
```

### 蜀咲樟縺励※縺・ｋ繧ｯ繧ｻ

- **Python** 窶・`True` / `False` / `None`縲√Μ繧ｹ繝医・ `[1, 'a', True]`縲∬ｾ樊嶌縺ｯ `{'a': 1}`縲・  `print(..., { sep, end })` 縺ｮ繧ｭ繝ｼ繝ｯ繝ｼ繝牙ｼ墓焚繧ｹ繧ｿ繧､繝ｫ縺ｫ繧ょｯｾ蠢懊・- **Ruby** 窶・`puts` 縺ｯ驟榊・繧・1 隕∫ｴ 1 陦後↓繝輔Λ繝・ヨ蛹悶＠縲∵忰蟆ｾ縺ｮ謾ｹ陦後ｒ莠碁㍾縺ｫ縺励∪縺帙ｓ縲・  `p` 縺ｯ `inspect` 蠖｢蠑擾ｼ・"hi"`, `nil`・峨ｒ蜃ｺ蜉帙＠縲∝ｼ墓焚繧偵◎縺ｮ縺ｾ縺ｾ霑斐＠縺ｾ縺吶・- **PHP** 窶・`echo true` 縺ｯ `1`縲～echo false` 縺ｯ菴輔ｂ蜃ｺ蜉帙＠縺ｾ縺帙ｓ縲Ａvar_dump` 縺ｯ繝舌う繝磯聞繧定｡ｨ遉ｺ縺・  ・・string(2) "hi"`・峨～print_r` 縺ｯ繧､繝ｳ繝・Φ繝医＆繧後◆ `Array ( 窶ｦ )` 縺ｮ繝ｬ繧､繧｢繧ｦ繝医ｒ蜀咲樟縺励∪縺吶・- **Go** 窶・`fmt.Print` 縺ｯ蜑榊ｾ後・荳｡譁ｹ縺梧枚蟄怜・縺ｧ縺ｪ縺・→縺阪□縺醍ｩｺ逋ｽ繧呈諺蜈･縺励∪縺吶ゅせ繝ｩ繧､繧ｹ縺ｯ `[1 2 3]`縲・  繝槭ャ繝励・ `map[a:1 b:2]`縲］il 縺ｯ `<nil>` 縺ｨ蜃ｺ蜉帙＠縺ｾ縺吶・- **C** 窶・`printf` 縺ｯ `%d %i %u %o %x %X %b %f %e %g %s %c`縲√ヵ繝ｩ繧ｰ `-+ 0#`縲∝ｹ・・邊ｾ蠎ｦ
  ・・*` 謖・ｮ壹ｒ蜷ｫ繧・峨↓蟇ｾ蠢懊Ａputs` 縺ｯ蟶ｸ縺ｫ `\n` 繧剃ｻ倥￠縺ｾ縺吶・
## 繧ｳ繝ｳ繝医Μ繝薙Η繝ｼ繝・
繧ｳ繝ｳ繝医Μ繝薙Η繝ｼ繧ｷ繝ｧ繝ｳ豁楢ｿ弱〒縺呻ｼ・Issue 縺ｮ遶九※譁ｹ繝ｻ繝励Ν繝ｪ繧ｯ繧ｨ繧ｹ繝医・騾√ｊ譁ｹ繝ｻ繝ｭ繝ｼ繧ｫ繝ｫ髢狗匱縺ｮ繧ｻ繝・ヨ繧｢繝・・縺ｯ
[CONTRIBUTING-ja.md](./CONTRIBUTING-ja.md) 繧貞盾辣ｧ縺励※縺上□縺輔＞縲・ode.js 18 莉･荳翫′蠢・ｦ√〒縺吶・
## 繝ｩ繧､繧ｻ繝ｳ繧ｹ

MIT ﾂｩ otoneko.
