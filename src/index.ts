// fxxkinmethod 窶・console output that emulates other languages' print functions.
// Each language is a namespace object; prefer the subpath exports
// (`fxxkinmethod/python`, 窶ｦ) when you only need one.

import { python } from "./languages/python.js";
import { ruby } from "./languages/ruby.js";
import { php } from "./languages/php.js";
import { go } from "./languages/go.js";
import { c } from "./languages/c.js";

export { python, ruby, php, go, c };
export type { PrintOptions } from "./languages/python.js";

export const languages = { python, ruby, php, go, c } as const;

export default languages;
