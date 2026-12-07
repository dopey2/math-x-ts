import Expression from "./Expression";
import { parseToNode } from "./parser/parser";


/**
 * @param {string} expression The expression.
 * @returns {Expression} The parsed expression.
 * @throws {Error} "Parse error" when the expression is malformed.
 */
export function parse(expression: string): Expression {
    return new Expression(parseToNode(expression));
}

/**
 * @param {string} expression The expression.
 * @returns {Expression} The last step of the solution.
 */
export function solve(expression: string): Expression {
    return parse(expression).solve();
}

/**
 * @param {string} expression The expression.
 * @returns {number} The value of the expression, NaN when it doesn't solve to a number.
 */
export function evaluate(expression: string): number {
    return parse(expression).evaluate();
}

export { Expression };
export type { MathNode } from "./model/nodes";
