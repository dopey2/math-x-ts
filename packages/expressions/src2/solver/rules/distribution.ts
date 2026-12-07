import { makeProduct, makeSum } from "../../model/builders";
import { MathNode, Term } from "../../model/nodes";
import { isSettledMonomial } from "../../model/predicates";
import { isFinalSumInParenthesis } from "../step";


/**
 * @param {MathNode} node A factor.
 * @returns {Term[]} The terms of the sum in the parenthesis, or the factor itself as a single term.
 */
function termsOf(node: MathNode): Term[] {
    if (node.type === "Parenthesis" && node.content.type === "Sum") {
        return node.content.terms;
    }

    return [{ sign: "+", node }];
}

/**
 * @param {MathNode} node A factor.
 * @returns {boolean} True when the factor can take part in a distribution.
 */
function isDistributable(node: MathNode): boolean {
    return node.type === "Number" || isSettledMonomial(node) || isFinalSumInParenthesis(node);
}

/**
 * Distribute a product over a parenthesis, in one step:
 * a * (b + c) gives a * b + a * c, and (a + b) * (c + d) gives a * c + a * d + b * c + b * d.
 *
 * The sign of each product is the product of the signs in front of its terms.
 * The factors are copied as they are, a negative number keeps its own sign.
 *
 * @param {MathNode} left The left factor.
 * @param {MathNode} right The right factor.
 * @returns {MathNode | null} The sum of the products, null when this is not a distribution.
 */
export function distribute(left: MathNode, right: MathNode): MathNode | null {
    if (!isFinalSumInParenthesis(left) && !isFinalSumInParenthesis(right)) {
        return null;
    }

    if (!isDistributable(left) || !isDistributable(right)) {
        return null;
    }

    const terms: Term[] = [];

    termsOf(left).forEach((a) => {
        termsOf(right).forEach((b) => {
            terms.push({
                sign: a.sign === b.sign ? "+" : "-",
                node: makeProduct([{ operator: "*", node: a.node }, { operator: "*", node: b.node }]),
            });
        });
    });

    return makeSum(terms);
}
