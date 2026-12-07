import { monomial, number } from "../../model/builders";
import { MathNode, MonomialNode } from "../../model/nodes";
import { step } from "../step";


/**
 * Simplify a monomial: solve its exponent, then x ^ {0} is 1, x ^ {1} is x, 0x is 0 and 1x is x.
 *
 * @param {MonomialNode} node The monomial.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepMonomial(node: MonomialNode): MathNode | null {
    const { unknown, exponent } = node;
    const COEFFICIENT = node.coefficient;

    if (exponent !== null) {
        const nextExponent = step(exponent);

        if (nextExponent !== null) {
            return monomial(COEFFICIENT, node.isCoefficientWritten, unknown, nextExponent);
        }

        if (exponent.type === "Number" && exponent.value === 0) {
            return number(COEFFICIENT);
        }

        if (exponent.type === "Number" && exponent.value === 1) {
            return monomial(COEFFICIENT, node.isCoefficientWritten, unknown, null);
        }
    }

    if (COEFFICIENT === 0) {
        return number(0);
    }

    if (node.isCoefficientWritten) {
        return monomial(COEFFICIENT, false, unknown, exponent);
    }

    return null;
}
