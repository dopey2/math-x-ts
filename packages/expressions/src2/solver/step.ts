import { MathNode } from "../model/nodes";
import { isValue } from "../model/predicates";
import { stepFraction } from "./rules/fraction";
import { stepMonomial } from "./rules/monomial";
import { stepNegative } from "./rules/negative";
import { stepParenthesis } from "./rules/parenthesis";
import { stepPower } from "./rules/power";
import { stepProduct } from "./rules/product";
import { stepSum } from "./rules/sum";


/**
 * Where a node sits, for the rules that depend on it.
 */
export interface StepContext {
    /**
     * "negative": the node is right after a minus, eg: the parenthesis of -(2 + 3).
     * "powerBase": the node is the base of a power, eg: the parenthesis of (1 + 3) ^ {2}.
     */
    parent?: "negative" | "powerBase";
}

/**
 * Compute the next step of a node.
 *
 * Each call reads the current state of the node and picks the rule to apply, nothing is kept between steps.
 * Null means that no rule applies: the node is either fully simplified or stuck (eg: a division by zero),
 * isFinal tells which.
 *
 * @param {MathNode} node The node.
 * @param {StepContext} context Where the node sits.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function step(node: MathNode, context: StepContext = {}): MathNode | null {
    switch (node.type) {
        case "Number":
            return null;
        case "Monomial":
            return stepMonomial(node);
        case "Fraction":
            return stepFraction(node);
        case "Power":
            return stepPower(node);
        case "Negative":
            return stepNegative(node);
        case "Parenthesis":
            return stepParenthesis(node, context);
        case "Product":
            return stepProduct(node);
        case "Sum":
            return stepSum(node);
    }
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True when the node is fully simplified: a value, or a sum of values with nothing to combine.
 */
export function isFinal(node: MathNode): boolean {
    if (isValue(node)) {
        return true;
    }

    return node.type === "Sum" && node.terms.every((term) => isValue(term.node)) && stepSum(node) === null;
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for a parenthesis around a fully simplified sum, eg: (x + 3).
 */
export function isFinalSumInParenthesis(node: MathNode): boolean {
    return node.type === "Parenthesis" && node.content.type === "Sum" && isFinal(node.content);
}

/**
 * Compute the next step of a whole expression.
 *
 * @param {MathNode} node The expression.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepRoot(node: MathNode): MathNode | null {
    const next = step(node);

    if (next === null && isFinalSumInParenthesis(node) && node.type === "Parenthesis") {
        return node.content;
    }

    return next;
}
