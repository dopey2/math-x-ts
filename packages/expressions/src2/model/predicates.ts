import { gcd } from "./number-helpers";
import { FractionNode, MathNode, MonomialNode, NumberNode } from "./nodes";


/**
 * A fraction whose numerator and denominator are numbers.
 */
export interface SimpleFraction extends FractionNode {
    numerator: NumberNode;
    denominator: NumberNode;
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for a fraction of two numbers, eg: {6} / {4}.
 */
export function isSimpleFraction(node: MathNode): node is SimpleFraction {
    return node.type === "Fraction" && node.numerator.type === "Number" && node.denominator.type === "Number";
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for a fraction of two numbers that can't be simplified:
 *                    irreducible, not a whole number, with a positive denominator.
 */
export function isFinalFraction(node: MathNode): node is SimpleFraction {
    if (!isSimpleFraction(node)) {
        return false;
    }

    const NUMERATOR = node.numerator.value;
    const DENOMINATOR = node.denominator.value;

    if (DENOMINATOR <= 0 || Number.isInteger(NUMERATOR / DENOMINATOR)) {
        return false;
    }

    const ARE_INTEGERS = Number.isInteger(NUMERATOR) && Number.isInteger(DENOMINATOR);
    return !ARE_INTEGERS || gcd(NUMERATOR, DENOMINATOR) === 1;
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for a monomial with nothing left to simplify, eg: x, -3x, 2x ^ {3}.
 */
export function isSettledMonomial(node: MathNode): node is MonomialNode {
    if (node.type !== "Monomial" || node.isCoefficientWritten || node.coefficient === 0) {
        return false;
    }

    const { exponent } = node;
    return exponent === null || (exponent.type === "Number" && exponent.value !== 0 && exponent.value !== 1);
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for a single value with nothing left to simplify:
 *                    a number, a final fraction or a settled monomial.
 */
export function isValue(node: MathNode): node is NumberNode | SimpleFraction | MonomialNode {
    return node.type === "Number" || isFinalFraction(node) || isSettledMonomial(node);
}
