# @math-x-ts/expressions

<p>
  <a href="https://www.npmjs.com/package/@math-x-ts/expressions"><img src="https://img.shields.io/npm/v/@math-x-ts/expressions.svg?&color=default" alt="npm version"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT license"></a>
</p>

Parse mathematical expressions, evaluate them, and get a **step by step solution** that shows every intermediate step, the way a student would write it.

## Install

```bash
npm install @math-x-ts/expressions
```

The package ships both ES modules and CommonJS, with TypeScript types. It targets ES2020.

## Usage

### Evaluate an expression

```ts
import { evaluate } from '@math-x-ts/expressions';

console.log(evaluate('4 * (1 + 2)')); // 12
```

### Get a step by step solution

```ts
import { parse } from '@math-x-ts/expressions';

const mathNode = parse('4 * (1 + 2)');
const steps = mathNode.solveAll();

console.log(steps[0].toString()); // '4 * (1 + 2)'
console.log(steps[1].toString()); // '4 * 3'
console.log(steps[2].toString()); // '12'
```

### Fractions

Fractions are solved step by step: first a common denominator, then the addition, then the result is reduced to lowest terms, with the division shown as its own step.

```ts
import { parse } from '@math-x-ts/expressions';

const mathNode = parse('2 / 6 + 2 / 2');
const steps = mathNode.solveAll();

console.log(steps[0].toString()); // '{2} / {6} + {2} / {2}'
console.log(steps[1].toString()); // '{2} / {6} + {2 * 3} / {2 * 3}'
console.log(steps[2].toString()); // '{2} / {6} + {6} / {6}'
console.log(steps[3].toString()); // '{2 + 6} / {6}'
console.log(steps[4].toString()); // '{8} / {6}'
console.log(steps[5].toString()); // '{8 : 2} / {6 : 2}'
console.log(steps[6].toString()); // '{4} / {3}'
```

A fraction result has no single number value, so `evaluate` returns `NaN` for it. Use `solve` to get the final step instead:

```ts
import { solve, evaluate } from '@math-x-ts/expressions';

const result = solve('2 / 6 + 2 / 2');

console.log(result.toString());           // '{4} / {3}'
console.log(evaluate('2 / 6 + 2 / 2'));   // NaN
```

### LaTeX output

Every step can be rendered as LaTeX, e.g. with KaTeX or MathJax:

```ts
import { parse } from '@math-x-ts/expressions';

const mathNode = parse('4 * (1 + 2)');
const steps = mathNode.solveAll();

console.log(steps[0].toTex()); // '4 \times (1 + 2)'
console.log(steps[1].toTex()); // '4 \times 3'
console.log(steps[2].toTex()); // '12'
```

## Syntax

| Symbol      | Meaning                                  | Example              | Result               |
|-------------|------------------------------------------|----------------------|----------------------|
| `+` `-`     | Addition, subtraction                    | `4 - 6`              | `-2`                 |
| `*`         | Multiplication                           | `4 * 3`              | `12`                 |
| `:`         | Division, gives a number                 | `10 : 4`             | `2.5`                |
| `/`         | Fraction, reduced to lowest terms        | `10 / 4`             | `{5} / {2}`          |
| `^`         | Exponent                                 | `2 ^ 3 + 1`          | `9`                  |
| `-`         | Negative                                 | `-(3 + 2) * 2`       | `-10`                |
| `( )`       | Parentheses                              | `4 * (1 + 2)`        | `12`                 |
| `{ }`       | Priority like a parenthesis, not rendered | `2 ^ {1 + 2}`<br>`{5 + 10} / {2 + 2}` | `8`<br>`{15} / {4}` |

Variables (`x`) and equations (`=`) can be parsed and printed, but not solved yet.

## API

### Functions

| Function               | Returns    | Description                                              |
|------------------------|------------|----------------------------------------------------------|
| `parse(expression)`    | `MathNode` | Parse an expression into a tree of math nodes            |
| `solve(expression)`    | `MathNode` | The last step of the solution                            |
| `evaluate(expression)` | `number`   | The numeric result, or `NaN` when the result isn't a number (e.g. a fraction) |

### `MathNode` methods

| Method                | Returns      | Description                                     |
|-----------------------|--------------|-------------------------------------------------|
| `solveAll()`          | `MathNode[]` | Every step, from the expression to the result   |
| `solveAllToString()`  | `string[]`   | Every step as a string                          |
| `solveAllToTex()`     | `string[]`   | Every step as LaTeX                             |
| `solveAllToJson()`    | `object[]`   | Every step as JSON                              |
| `next()`              | `MathNode`   | The next step only                              |
| `solve()`             | `MathNode`   | The last step                                   |
| `evaluate()`          | `number`     | The numeric result, or `NaN`                    |
| `toString()`          | `string`     | The expression as a string                      |
| `toTex()`             | `string`     | The expression as LaTeX                         |
| `toJson()`            | `object`     | The expression tree as JSON                     |
| `isEqual(node)`       | `boolean`    | Whether two trees are the same                  |
| `isAtomic`            | `boolean`    | `true` when the node can't be simplified further |

The node classes are exported too, to build or inspect trees directly: `Add`, `Constant`, `Divide`, `Equal`, `Exponent`, `Fraction`, `Multiply`, `Negative`, `Parenthesis`, `Subtract`, `Variable`, plus `MathNodeType`.

```ts
import { Add, Constant } from '@math-x-ts/expressions';

const mathNode = new Add(new Constant(1), new Constant(2));

console.log(mathNode.toString()); // '1 + 2'
console.log(mathNode.toJson());
// {
//   type: 'Add',
//   left: { type: 'Constant', value: 1 },
//   right: { type: 'Constant', value: 2 }
// }
```

## License

MIT
