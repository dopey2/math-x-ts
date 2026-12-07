# Changelog

All notable changes to this project will be documented in this file. Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

### @math-x-ts/expressions [0.1.1](https://github.com/dopey2/math-x-ts/compare/@math-x-ts/expressions@0.1.0...@math-x-ts/expressions@0.1.1) (2026-12-07)

Bug fixes only. Some expressions now give a different result or different steps: check the first section if you compare against stored results.

#### Expressions

##### Changed results

* **Uneven integer division gives a fraction:** `9 : 4` solves to `{9} / {4}` instead of `2.25`, and `6 : 4` is then reduced to `{3} / {2}`. `evaluate()` still returns the decimal value ([e7b426b](https://github.com/dopey2/math-x-ts/commit/e7b426b), [1c56a20](https://github.com/dopey2/math-x-ts/commit/1c56a20))
* **An exponent binds tighter than a minus:** `-3 ^ 2` means `-(3 ^ 2)` and solves to `-9`. Write `(-3) ^ 2` or `{-3} ^ 2` for a negative base ([46f4296](https://github.com/dopey2/math-x-ts/commit/46f4296))
* **Fraction × constant multiplies only the numerator:** `5 * {3} / {2}` gives `{15} / {2}` instead of `{3} / {2}` ([0bec4f8](https://github.com/dopey2/math-x-ts/commit/0bec4f8))
* **Invalid input throws a parse error** instead of hanging, including an operator with a missing operand ([a7604c5](https://github.com/dopey2/math-x-ts/commit/a7604c5), [f88caf8](https://github.com/dopey2/math-x-ts/commit/f88caf8))

##### Bug fixes

**Solving no longer loops forever**

* A negative fraction like `-{3} / {2}` is solved to the end ([7ce04cf](https://github.com/dopey2/math-x-ts/commit/7ce04cf))
* Solving stops at a division by zero; that step isn't atomic and `evaluate()` gives `NaN` ([f092a68](https://github.com/dopey2/math-x-ts/commit/f092a68))
* Solving stops when a step is identical to the previous one; the last step is then not atomic ([eb73eb9](https://github.com/dopey2/math-x-ts/commit/eb73eb9))

**Fractions**

* A fraction is reduced before it is combined with a constant ([fdd890d](https://github.com/dopey2/math-x-ts/commit/fdd890d)) or divided by one ([7babdce](https://github.com/dopey2/math-x-ts/commit/7babdce))
* Dividing a constant by a fraction multiplies by the inverted fraction ([be3a24c](https://github.com/dopey2/math-x-ts/commit/be3a24c))
* The dividend is solved before it is divided by a fraction ([ca6d72e](https://github.com/dopey2/math-x-ts/commit/ca6d72e))
* `evaluate()` works when the expression solves to a fraction ([1c56a20](https://github.com/dopey2/math-x-ts/commit/1c56a20))

**Signs**

* The sign of a negative denominator moves to the numerator ([45bd00d](https://github.com/dopey2/math-x-ts/commit/45bd00d))
* The sign stays inside a negative fraction numerator ([d980479](https://github.com/dopey2/math-x-ts/commit/d980479)) and a negative exponent ([f285bb2](https://github.com/dopey2/math-x-ts/commit/f285bb2))
* The sign of a negative number is folded the same way however the tree was built ([d4fc007](https://github.com/dopey2/math-x-ts/commit/d4fc007))
* A negative exponent base is shown in parentheses ([88d205d](https://github.com/dopey2/math-x-ts/commit/88d205d))
* A minus in front of a parenthesis is parsed correctly after an operator ([862b9fb](https://github.com/dopey2/math-x-ts/commit/862b9fb))

#### Tests and documentation

Repository-only changes. They don't affect how the package is used.

* **Specs:** new Gherkin features for evaluate, normalization, parse errors, division by zero, fraction division, fraction × constant and negative exponents, and more cases for base operations, exponents, fractions, negatives and parentheses. Every scenario now checks its last step ([ba0795b](https://github.com/dopey2/math-x-ts/commit/ba0795b), [07785bb](https://github.com/dopey2/math-x-ts/commit/07785bb) and earlier `test(expression)` commits)
* **Docs:** the live example uses `@math-x-ts/expressions` from source ([599c713](https://github.com/dopey2/math-x-ts/commit/599c713))

### @math-x-ts/expressions [0.1.0](https://github.com/dopey2/math-x-ts/compare/v0.0.12...v0.1.0) (2026-11-28)

First release of `@math-x-ts/expressions`. It replaces `@math-x-ts/core` and `@math-x-ts/parser` (0.0.12), which are merged into this single package.

#### Expressions

##### ⚠ Breaking changes

* **Package renamed:** install `@math-x-ts/expressions` and import everything from it, instead of `@math-x-ts/core` and `@math-x-ts/parser` ([ba5729e](https://github.com/dopey2/math-x-ts/commit/ba5729e))

  ```ts
  // before
  import { parse, evaluate } from '@math-x-ts/parser';
  import { MathNode, Fraction } from '@math-x-ts/core';

  // after
  import { parse, evaluate, MathNode, Fraction } from '@math-x-ts/expressions';
  ```

* **No UMD build:** the `unpkg` field and the `<script>`-tag bundle are removed. Use a CDN that serves ES modules instead (jsDelivr `+esm`, esm.sh) ([e58a839](https://github.com/dopey2/math-x-ts/commit/e58a839))
* **ES2020:** the build targets ES2020 instead of ES5 ([2887d9c](https://github.com/dopey2/math-x-ts/commit/2887d9c))
* **No deep imports:** the `exports` map only exposes the package root, so paths like `@math-x-ts/core/lib/cjs/Fraction` no longer resolve ([2887d9c](https://github.com/dopey2/math-x-ts/commit/2887d9c))

##### Features

* Reduce fraction results to lowest terms, with the division by the gcd shown as its own step: `{8} / {6}` → `{8 : 2} / {6 : 2}` → `{4} / {3}` ([5a28476](https://github.com/dopey2/math-x-ts/commit/5a28476))
* Solve operations on fractions when one of the operands is inside a parenthesis ([2ecd9ba](https://github.com/dopey2/math-x-ts/commit/2ecd9ba))
* **LaTeX multiplication:** `toTex()` renders `*` as `\times` ([84e5bdd](https://github.com/dopey2/math-x-ts/commit/84e5bdd))
* **Parentheses around a fraction are removed** when solving, which changes those steps ([2ecd9ba](https://github.com/dopey2/math-x-ts/commit/2ecd9ba))

##### Bug fixes

* Keep the operands in order when the right operand overrides the operator ([2841071](https://github.com/dopey2/math-x-ts/commit/2841071))

#### Dev tools upgrade

Repository-wide changes. They don't affect how the packages are used, except where listed above.

* **Workspaces:** npm workspaces instead of yarn ([a80b0ba](https://github.com/dopey2/math-x-ts/commit/a80b0ba))
* **Build:** tsdown replaces tsc and webpack ([2887d9c](https://github.com/dopey2/math-x-ts/commit/2887d9c), [8c54e8b](https://github.com/dopey2/math-x-ts/commit/8c54e8b), [e8931e6](https://github.com/dopey2/math-x-ts/commit/e8931e6))
* **Tests:** Vitest 5 replaces Jest 27, and the Gherkin specs run in Vitest with quickpickle instead of cucumber-js ([c1a0707](https://github.com/dopey2/math-x-ts/commit/c1a0707), [ee439fb](https://github.com/dopey2/math-x-ts/commit/ee439fb), [8989cbc](https://github.com/dopey2/math-x-ts/commit/8989cbc))
* **Browser tests removed**, together with puppeteer ([4dd2d6f](https://github.com/dopey2/math-x-ts/commit/4dd2d6f), [f0905a1](https://github.com/dopey2/math-x-ts/commit/f0905a1))
* **TypeScript 5.1** ([bef1cba](https://github.com/dopey2/math-x-ts/commit/bef1cba))
* **ESLint 10** with a flat config and typescript-eslint 8 ([cfaeb9a](https://github.com/dopey2/math-x-ts/commit/cfaeb9a), [51a79bd](https://github.com/dopey2/math-x-ts/commit/51a79bd))
* **CI:** a new GitHub Actions workflow runs lint, type check, tests on Node 22, 24 and 26, the build, and a package check ([1bb6f99](https://github.com/dopey2/math-x-ts/commit/1bb6f99))
* **Shared config:** the base tsconfig lives at the repository root ([5e437bc](https://github.com/dopey2/math-x-ts/commit/5e437bc))
* **Removed unused tools:** tslint, source-map-support, commitizen, nyc, all-contributors, a duplicate netlify-cli, and the `.npmignore` files ([8e7bc13](https://github.com/dopey2/math-x-ts/commit/8e7bc13), [b9fd677](https://github.com/dopey2/math-x-ts/commit/b9fd677), [dfd3c46](https://github.com/dopey2/math-x-ts/commit/dfd3c46), [dc90ef7](https://github.com/dopey2/math-x-ts/commit/dc90ef7), [01b009b](https://github.com/dopey2/math-x-ts/commit/01b009b), [33845b0](https://github.com/dopey2/math-x-ts/commit/33845b0), [5835086](https://github.com/dopey2/math-x-ts/commit/5835086))

### [0.0.12](https://github.com/dopey2/math-x-js/compare/v0.0.11...v0.0.12) (2023-05-13)

* **generix**: Update documentation
* **generix**: Update package metadata

### [0.0.11](https://github.com/dopey2/math-x-js/compare/v0.0.10...v0.0.11) (2023-05-13)


### Features

* **generix:** Add combination with repetition method ([6d7eade](https://github.com/dopey2/math-x-js/commit/6d7eade2c0c8e94cc5b569281204a389b2b1d5f7))
* **generix:** Add default parameter to combination without repetition ([6c9533d](https://github.com/dopey2/math-x-js/commit/6c9533d881bdb3ed7aef387491a9e860426dc217))
* **generix:** Add named export from package ([4ed64f7](https://github.com/dopey2/math-x-js/commit/4ed64f7fabd79db3f37983ff3942ad6bb7d59a8d))
* **generix:** Add permutation without repetition ([31ab34b](https://github.com/dopey2/math-x-js/commit/31ab34b64a800b6b6de7c7caf08f26b2577ce323))
* **generix:** Add a combination class for combination generation ([8d05e55](https://github.com/dopey2/math-x-js/commit/8d05e55c7e98aa8aead90607c07c0c72c66ccec9))
* **generix:** Add a combinations package ([542b7ab](https://github.com/dopey2/math-x-js/commit/542b7abc720ad78ee662a4af983b1d81c663fc18))
* **generix:** Add a combinations package ([3a64522](https://github.com/dopey2/math-x-js/commit/3a645224a2e20562a44c656c57b55fd73f84d314))


### Bug Fixes

* **core:** Check if the compared node exist in the isEqual method ([8113f53](https://github.com/dopey2/math-x-js/commit/8113f53d27b72fc355ec078620f23ef03db5aaf8))

### [0.0.10](https://github.com/dopey2/math-x-js/compare/v0.0.9...v0.0.10) (2023-02-02)


### Features

* **_specs:** init features files for base operation, exponent & parenthesis ([13649c5](https://github.com/dopey2/math-x-js/commit/13649c5ee7cf46c8293d9071d7057f00421154aa))
* **_specs:** init the specifications project using cucumber ([a924e14](https://github.com/dopey2/math-x-js/commit/a924e14924208f127be9270110575c759ca2b832))
* **_specs:** negative test case ([8a99355](https://github.com/dopey2/math-x-js/commit/8a9935549589b49a508d30f570ace9efdaf3cc33))
* **core:** Add Equal & Variable Math Node ([7d100a5](https://github.com/dopey2/math-x-js/commit/7d100a58d7c89b2f6f435c30e92ab0a94c2bd1af))
* **documentation:** Update documentation ([3238af9](https://github.com/dopey2/math-x-js/commit/3238af90c0566f8b48da33421cad68db16a4514b))
* **documentation:** update documention ([ffc6e07](https://github.com/dopey2/math-x-js/commit/ffc6e0756a271cebc9c49496bf00dbbf55c7e883))
* **parser:** Parse equation ([54f89f3](https://github.com/dopey2/math-x-js/commit/54f89f30ce996bab099f50796382451a53c0819e))
* **specs:** add exponents specifications ([e066192](https://github.com/dopey2/math-x-js/commit/e066192252c63c6fc418e419b6463efa35271b0c))
* **specs:** add isometric constraints to specifications ([73339ce](https://github.com/dopey2/math-x-js/commit/73339cea935035a70e92d56b98fc0163b7fe2208))
* **specs:** add specifications for normalization syntaxe ([44eb4fe](https://github.com/dopey2/math-x-js/commit/44eb4feb7cb87a0c10bed5230ef6cd415790211a))
* **specs:** add specifications for parenthesis ([c8381cd](https://github.com/dopey2/math-x-js/commit/c8381cdc3203e15503565f48eaf0c93208fc5cd2))
* **specs:** move fractions tests to specs project ([e307083](https://github.com/dopey2/math-x-js/commit/e307083475a2c0ffc832dbb36502e60759143fee))
* **specs:** move negative tests to specs project ([59882b5](https://github.com/dopey2/math-x-js/commit/59882b5f128c3337924b64161fa3747e500c04d3))
* **specs:** negative specifications ([99c1b9d](https://github.com/dopey2/math-x-js/commit/99c1b9de65c81ebce24c88ce750785c10aa20c72))
* **specs:** specifications tests ([7ae8e6c](https://github.com/dopey2/math-x-js/commit/7ae8e6c8d2ed5fb5cad315650831dc125848fac9))


### Bug Fixes

* **core:** Fix toTex() method in Equal node ([fff9884](https://github.com/dopey2/math-x-js/commit/fff9884dd8cdf1ca067c3733717c8ebb5a5aafa0))
* **negative:** fix negatives case according to specs ([6f15b04](https://github.com/dopey2/math-x-js/commit/6f15b04d53ac5de6e975856c003ee053f7114f76))
* **path:** Import libs from root/index.ts ([0fcaf99](https://github.com/dopey2/math-x-js/commit/0fcaf991a1d2966c944d0c0593cfdbdee2cf1506))

### 0.0.9 (2022-03-06)

### (First official release)
