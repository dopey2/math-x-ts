import { fraction, makeSum, negateLiteral, negative, number, parenthesis } from "../../model/builders";
import { MathNode, MonomialNode, NegativeNode, NumberNode } from "../../model/nodes";
import { isValue, SimpleFraction } from "../../model/predicates";
import { isFinal, step } from "../step";


/**
 * @param {NumberNode | SimpleFraction | MonomialNode} value A value.
 * @returns {MathNode} The opposite value, the sign of a fraction goes in its numerator.
 */
function negateValue(value: NumberNode | SimpleFraction | MonomialNode): MathNode {
    if (value.type === "Fraction") {
        return fraction(number(-value.numerator.value), value.denominator);
    }

    return negateLiteral(value);
}

/**
 * Simplify a minus in front of something.
 *
 * In front of a parenthesis: the content is solved first, then -(5) becomes -5
 * and -(x - 3) changes every sign: -x + 3.
 * In front of anything else (eg: a fraction): the content is solved, and the minus goes into the result
 * in the same step once it is a value: -{3 * 3} / {2} gives {-9} / {2}.
 *
 * @param {NegativeNode} node The negative.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepNegative(node: NegativeNode): MathNode | null {
    const { content } = node;

    if (content.type === "Parenthesis") {
        const inner = content.content;

        if (isValue(inner)) {
            return negateValue(inner);
        }

        const nextInner = step(inner);

        if (nextInner !== null) {
            return negative(parenthesis(nextInner));
        }

        if (inner.type === "Parenthesis") {
            return negative(inner);
        }

        if (inner.type === "Sum" && isFinal(inner)) {
            return makeSum(inner.terms.map((term) => ({ sign: term.sign === "+" ? "-" : "+", node: term.node })));
        }

        return null;
    }

    if (isValue(content)) {
        return negateValue(content);
    }

    const next = step(content);

    if (next === null) {
        return null;
    }

    return isValue(next) ? negateValue(next) : negative(next);
}
