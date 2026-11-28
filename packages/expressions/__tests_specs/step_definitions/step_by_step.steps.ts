import * as assert from 'assert';
import { Given, When, Then } from 'quickpickle';
import { parse, evaluate, solve, MathNode } from '../../src';


interface StepByStepWorld {
    expression: string;
    mathNode: MathNode;
    steps: MathNode[];
}

Given('the expression {string}', (world: StepByStepWorld, expression: string) => {
    world.expression = expression;
});

When('the expression is parsed', (world: StepByStepWorld) => {
    world.mathNode = parse(world.expression);
    world.steps = world.mathNode.solveAll();
});

/**
 * Since there are 2 syntax: the normalized syntax and the non normalized one
 * We must make sure that both syntax produce the same math node
 * For example "4 / 2" when parsed is "{4} / {2}"
 * Then both expression when parsed should have deep equals nodes
 */
Then('the parsed expression should be isometric', (world: StepByStepWorld) => {
    assert.deepStrictEqual(
        world.mathNode.toJson(),
        parse(world.mathNode.toString()).toJson()
    );
});

Then('the string output should be {string}', (world: StepByStepWorld, result: string) => {
    assert.strictEqual(world.mathNode.toString(), result);
});

Then('step {int} should be {string}', (world: StepByStepWorld, step: number, result: string) => {
    assert.strictEqual(world.steps[step].toString(), result);
});

Then('step {int} should be atomic', (world: StepByStepWorld, step: number) => {
    assert.strictEqual(world.steps[step].isAtomic, true);
    assert.strictEqual(world.steps[step + 1], undefined);

    // Also checking that evaluate & solve functions are working correctly
    assert.strictEqual(evaluate(world.expression), world.steps[step].value);
    assert.strictEqual(solve(world.expression).value, world.steps[step].value);
});