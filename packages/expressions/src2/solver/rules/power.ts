import { fraction, makeProduct, monomial, number, power } from "../../model/builders";
import { Factor, MathNode, PowerNode } from "../../model/nodes";
import { isFinalFraction, isSettledMonomial } from "../../model/predicates";
import { isFinalSumInParenthesis, step } from "../step";


/**
 * Simplify a power.
 *
 * The base and the exponent are solved first, together. Then:
 * a power of a number is computed, a power of a monomial too ((2x) ^ {2} gives 4x ^ {2}),
 * a power of a sum is written as a product ((x + 3) ^ {2} gives (x + 3) * (x + 3)),
 * a power of a fraction applies to its numerator and its denominator.
 *
 * @param {PowerNode} node The power.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepPower(node: PowerNode): MathNode | null {
    const nextBase = step(node.base, { parent: "powerBase" });
    const nextExponent = step(node.exponent);

    if (nextBase !== null || nextExponent !== null) {
        return power(nextBase ?? node.base, nextExponent ?? node.exponent);
    }

    if (node.exponent.type !== "Number") {
        return null;
    }

    const EXPONENT = node.exponent.value;
    const base = node.base.type === "Parenthesis" ? node.base.content : node.base;

    if (base.type === "Number") {
        return number(Math.pow(base.value, EXPONENT));
    }

    if (!Number.isInteger(EXPONENT) || EXPONENT < 0) {
        return null;
    }

    if (isSettledMonomial(base)) {
        const DEGREE = base.exponent !== null && base.exponent.type === "Number" ? base.exponent.value : 1;

        return EXPONENT === 0
            ? number(1)
            : monomial(Math.pow(base.coefficient, EXPONENT), false, base.unknown, number(DEGREE * EXPONENT));
    }

    if (isFinalSumInParenthesis(node.base)) {
        if (EXPONENT === 0) {
            return number(1);
        }

        const factors: Factor[] = [];

        for (let count = 0; count < EXPONENT; count += 1) {
            factors.push({ operator: "*", node: node.base });
        }

        return makeProduct(factors);
    }

    if (isFinalFraction(base)) {
        return EXPONENT === 0
            ? number(1)
            : fraction(power(base.numerator, node.exponent), power(base.denominator, node.exponent));
    }

    return null;
}
