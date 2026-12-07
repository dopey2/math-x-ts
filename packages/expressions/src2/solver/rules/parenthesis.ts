import { parenthesis } from "../../model/builders";
import { MathNode, ParenthesisNode } from "../../model/nodes";
import { isValue } from "../../model/predicates";
import { step, StepContext } from "../step";


/**
 * Solve the content of a parenthesis, and drop the parenthesis once it holds a single operand.
 *
 * The parenthesis is kept after a minus, where -(5) becomes -5 in its own step,
 * and around the base of a power unless the base is a positive number.
 * A parenthesis around a sum that can't be simplified is left to the rule of what surrounds it
 * (distribution, power of a sum, minus in front of a parenthesis...).
 *
 * @param {ParenthesisNode} node The parenthesis.
 * @param {StepContext} context Where the parenthesis sits.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepParenthesis(node: ParenthesisNode, context: StepContext): MathNode | null {
    const next = step(node.content);

    if (next === null) {
        // A parenthesis around a parenthesis is redundant: ((x + 1)) becomes (x + 1)
        if (node.content.type === "Parenthesis") {
            return node.content;
        }

        return context.parent === undefined && isValue(node.content) ? node.content : null;
    }

    if (context.parent === "negative") {
        return parenthesis(next);
    }

    if (context.parent === "powerBase") {
        return next.type === "Number" && next.value >= 0 ? next : parenthesis(next);
    }

    return next.type === "Sum" || next.type === "Product" ? parenthesis(next) : next;
}
