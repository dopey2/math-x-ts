import * as assert from 'assert';
import { Given, When, Then } from 'quickpickle';
import { parse, evaluate, solve, MathNode } from '../../src';


interface ExpressionWorld {
    expression: string;
    mathNode: MathNode;
    steps: MathNode[];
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
});

Then('step {int} in tex should be {string}', (world: ExpressionWorld, step: number, result: string) => {
    assert.ok(world.steps[step], `There is no step ${step}`);
    assert.strictEqual(world.steps[step].toTex(), result);
});

Then('step {int} should be the last step', (world: ExpressionWorld, step: number) => {
    assert.strictEqual(world.steps[step].isAtomic, true);
    assert.strictEqual(world.steps[step + 1], undefined);
});

Then('step {int} should be atomic',(world: ExpressionWorld, step: number) => {
    assert.strictEqual(world.steps[step].isAtomic, true);
    assert.strictEqual(world.steps[step + 1], undefined);

    // Also checking that evaluate & solve functions are working correctly
    assert.strictEqual(evaluate(world.expression), world.steps[step].value);
    assert.strictEqual(solve(world.expression).value, world.steps[step].value);
});