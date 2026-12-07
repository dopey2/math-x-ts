import * as assert from 'assert';
import { Given, When, Then } from 'quickpickle';
import * as legacyEngine from '../../src';
import * as nextEngine from '../../src2';


/**
 * What the specs need from a parsed expression, whichever engine built it.
 */
interface SpecExpression {
    isAtomic: boolean;
    solveAll(): SpecExpression[];
    numericValue(): number | null;
    toString(): string;
    toTex(): string;
    toJson(): object;
}

interface SpecEngine {
    parse(expression: string): SpecExpression;
    solve(expression: string): SpecExpression;
    evaluate(expression: string): number;
}

// The specs run on "src" by default, and on "src2" with ENGINE=src2
const { parse, evaluate, solve }: SpecEngine = process.env.ENGINE === 'src2' ? nextEngine : legacyEngine;

interface ExpressionWorld {
    expression: string;
    mathNode: SpecExpression;
    steps: SpecExpression[];
    // The highest step number checked so far, so "last step" can check that nothing comes in between
    lastCheckedStep?: number;
}

Given('the expression {string}', (world: ExpressionWorld, expression: string) => {
    world.expression = expression;
});

When('the expression is parsed', (world: ExpressionWorld) => {
    world.mathNode = parse(world.expression);
    world.steps = world.mathNode.solveAll();
});

Then('the expression should evaluate to {float}', (world: ExpressionWorld, result: number) => {
    assert.strictEqual(evaluate(world.expression), result);
});

Then('parsing should fail with {string}',(world: ExpressionWorld, message: string) => {
    assert.throws(() => parse(world.expression), { message });
});

/**
 * Since there are 2 syntax: the normalized syntax and the non normalized one
 * We must make sure that both syntax produce the same math node
 * For example "4 / 2" when parsed is "{4} / {2}"
 * Then both expression when parsed should have deep equals nodes
 */
Then('the parsed expression should be isometric', (world: ExpressionWorld) => {
    assert.deepStrictEqual(
        world.mathNode.toJson(),
        parse(world.mathNode.toString()).toJson()
    );
});

Then('the string output should be {string}', (world: ExpressionWorld, result: string) => {
    assert.strictEqual(world.mathNode.toString(), result);
});

Then('step {int} should be {string}', (world: ExpressionWorld, step: number, result: string) => {
    assert.ok(
        world.steps[step],
        `There is no step ${step}, solving stopped at step ${world.steps.length - 1}: "${world.steps[world.steps.length - 1]}"`
    );
    assert.strictEqual(world.steps[step].toString(), result);
    world.lastCheckedStep = Math.max(world.lastCheckedStep ?? -1, step);
});

Then('step {int} in tex should be {string}', (world: ExpressionWorld, step: number, result: string) => {
    assert.ok(world.steps[step], `There is no step ${step}`);
    assert.strictEqual(world.steps[step].toTex(), result);
    world.lastCheckedStep = Math.max(world.lastCheckedStep ?? -1, step);
});

/**
 * The last step comes right after the last numbered step checked, and solving is finished there.
 * evaluate() and solve() must agree with it.
 */
Then('last step should be {string}', (world: ExpressionWorld, result: string) => {
    const LAST_INDEX = world.steps.length - 1;
    const EXPECTED_INDEX = (world.lastCheckedStep ?? -1) + 1;
    const lastStep = world.steps[LAST_INDEX];

    assert.strictEqual(
        LAST_INDEX,
        EXPECTED_INDEX,
        `Expected the last step to be step ${EXPECTED_INDEX}, but solving stopped at step ${LAST_INDEX}: "${lastStep}"`
    );
    assert.strictEqual(lastStep.toString(), result);
    assert.strictEqual(lastStep.isAtomic, true);

    assert.strictEqual(solve(world.expression).toString(), result);
    assert.ok(Object.is(evaluate(world.expression), lastStep.numericValue() ?? NaN));
});

/**
 * An expression with an unknown is simplified as far as it goes: the simplified form comes right after
 * the last numbered step checked, solve() agrees with it, and evaluate() gives NaN since x has no value.
 */
Then('the simplified form should be {string}', (world: ExpressionWorld, result: string) => {
    const LAST_INDEX = world.steps.length - 1;
    const EXPECTED_INDEX = (world.lastCheckedStep ?? -1) + 1;
    const lastStep = world.steps[LAST_INDEX];

    assert.strictEqual(
        LAST_INDEX,
        EXPECTED_INDEX,
        `Expected the simplified form at step ${EXPECTED_INDEX}, but solving stopped at step ${LAST_INDEX}: "${lastStep}"`
    );
    assert.strictEqual(lastStep.toString(), result);

    assert.strictEqual(solve(world.expression).toString(), result);
    assert.ok(Number.isNaN(evaluate(world.expression)));
});

/**
 * Solving can't go further (eg: a division by zero): it stops right after the last numbered step checked,
 * the last step isn't atomic and evaluate() gives NaN.
 */
Then('solving should stop at {string}', (world: ExpressionWorld, result: string) => {
    const LAST_INDEX = world.steps.length - 1;
    const EXPECTED_INDEX = (world.lastCheckedStep ?? -1) + 1;
    const lastStep = world.steps[LAST_INDEX];

    assert.strictEqual(
        LAST_INDEX,
        EXPECTED_INDEX,
        `Expected solving to stop at step ${EXPECTED_INDEX}, but it stopped at step ${LAST_INDEX}: "${lastStep}"`
    );
    assert.strictEqual(lastStep.toString(), result);
    assert.strictEqual(lastStep.isAtomic, false);
    assert.ok(Number.isNaN(evaluate(world.expression)));
});
