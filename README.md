# math-x-ts
> Math parser, AST builder for math expressions &amp; step by step solutions

<br>

<p>
  <a href="https://github.com/dopey2/math-x-ts/actions/workflows/checks.yml"><img src="https://github.com/dopey2/math-x-ts/actions/workflows/checks.yml/badge.svg" alt="CI"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT license"></a>
</p>


**[📝 Documentation](https://mathxts.netlify.app/docs/intro)**
<br>
**[🧑‍💻 Live Demo](https://mathxts.netlify.app/docs/live-example)**
<br>


## Introduction
This library is part of an educational project. Its main goal is to give a step by step solution for any mathematical expression.

## Packages

| Package                                          | Version                                                                                                                                                         | Description                                                     |
|--------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------|
| [`@math-x-ts/expressions`](packages/expressions) | [![npm version](https://img.shields.io/npm/v/@math-x-ts/expressions.svg?&color=default)](https://www.npmjs.com/package/@math-x-ts/expressions) | Parse, evaluate and solve mathematical expressions step by step |
| [`@math-x-ts/generix`](packages/generix)         | [![npm version](https://img.shields.io/npm/v/@math-x-ts/generix.svg?&color=default)](https://www.npmjs.com/package/@math-x-ts/generix)         | Generate combinations and permutations                          |

## Quick example

```bash
npm install @math-x-ts/expressions
```

```ts
import { parse } from '@math-x-ts/expressions';

const mathNode = parse('4 * (1 + 2)');
const steps = mathNode.solveAll();

console.log(steps[0].toString()); // '4 * (1 + 2)'
console.log(steps[1].toString()); // '4 * 3'
console.log(steps[2].toString()); // '12'
```

See the [`@math-x-ts/expressions` README](packages/expressions/README.md) for fractions, LaTeX output, the syntax and the full API.

## Development

This repository is an npm workspaces monorepo.

```bash
npm install          # install every package
npm run build        # build expressions and generix
npm run test         # run the tests
npm run check:all    # type check, lint and test
npm run docs:start   # start the documentation site locally
```
