# Contribution Guide

**English** | [譌･譛ｬ隱枉(./CONTRIBUTING-ja.md)

Contributions Welcome! We'd be glad to have your help.
You can contribute in the following ways.

- **Create an Issue** 窶・propose a new language or function, or report a bug.
- **Pull Request** 窶・fix a bug or typo, add a language, refactor the code.
- **Share** 窶・talk about `fxxkinmethod` on your blog, X, and elsewhere.
- **Use it** 窶・try it in your own project and tell us how it went.

> [!NOTE]
>
> This is a joke package 窶・it reproduces how other languages print values to the
> console. Accuracy is appreciated, but having fun comes first. If a proposal
> makes the library less fun or much heavier, it may not be accepted. Don't worry
> though 窶・`fxxkinmethod` is tested well and polished by its contributors, and
> we'll try to keep it small, faithful, and a little bit cursed.

## Installing dependencies

This project uses **npm** and requires **Node.js >= 18**.

```sh
npm install
```

## Updating dependencies

When bumping a dependency, keep two things in mind:

- Don't break peer dependencies 窶・a clean `npm install` should finish with no
  `ERESOLVE` / peer warnings.
- Don't drop Node 18 support (the package targets `engines.node >= 18`).

Then run the checks below before committing.

## Development scripts

The `check` / `fix` shortcuts cover everything; the rest are the individual
steps. All of them operate on `./src/**`.

```sh
npm run check         # typecheck + format:check + lint:check + test
npm run fix           # auto-fix: format + lint:fix

npm run typecheck     # type-check with tsc (no emit)
npm test              # run the test suite (vitest)
npm run test:watch    # run tests in watch mode
npm run lint:check    # lint with ESLint
npm run lint:fix      # lint and auto-fix
npm run format        # format with Prettier
npm run format:check  # check formatting without writing
npm run build         # bundle to dist/ with tsup (cjs + esm + d.ts)
```

## Pull Requests

Before opening a PR, please make sure everything passes:

```sh
npm run check
```

(`npm publish` runs the same gate plus the build via `prepublishOnly`.)

Please add or update tests for any behavior you change. Each language lives under
`src/languages/` with a matching `*.test.ts`.

## Adding a language

Each language is a self-contained module. To add one (say, `perl`):

1. Create `src/languages/perl.ts` that exports the individual functions **and** a
   `perl` namespace object 窶・follow an existing module such as
   [`src/languages/c.ts`](./src/languages/c.ts).
2. Add `src/languages/perl.test.ts`.
3. Register it in [`src/index.ts`](./src/index.ts) (re-export it and add it to
   `languages`).
4. Add the entry to [`tsup.config.ts`](./tsup.config.ts) and the subpath to
   `exports` in [`package.json`](./package.json), so that
   `import { say } from "fxxkinmethod/perl"` works in both ESM and CJS.
5. Reuse the shared helpers in `src/internal/` (`stdout` / `stderr` and the
   C-style `sprintf`) rather than writing your own.

## Reporting a bug

Open an Issue and include:

- which language / function,
- a short snippet of how you called it,
- the output you got vs. what the real language prints.

The closer the repro is to the real language's behavior, the faster we can make
`fxxkinmethod` match it.
