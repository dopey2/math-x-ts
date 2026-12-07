import { fraction, makeProduct, monomial, negative, number } from "../../model/builders";
import { Factor, FactorOperator, MathNode, MonomialNode, NumberNode, ProductNode } from "../../model/nodes";
import { isFinalFraction, isSettledMonomial, isSimpleFraction, SimpleFraction } from "../../model/predicates";
import { step } from "../step";
import { distribute } from "./distribution";
import { stepFraction } from "./fraction";


const single = (node: MathNode): Factor[] => [{ operator: "*", node }];

/**
 * @param {MonomialNode} node A settled monomial.
 * @returns {number} The power of its unknown.
 */
function degreeOf(node: MonomialNode): number {
    return node.exponent !== null && node.exponent.type === "Number" ? node.exponent.value : 1;
}

/**
 * @param {number} coefficient The coefficient.
 * @param {string} unknown The unknown.
 * @param {number} degree The power of the unknown.
 * @returns {MathNode} The monomial, or a number when the coefficient or the power is zero.
 */
function toMonomial(coefficient: number, unknown: string, degree: number): MathNode {
    if (coefficient === 0 || degree === 0) {
        return number(coefficient);
    }

    return monomial(coefficient, false, unknown, degree === 1 ? null : number(degree));
}

/**
 * @param {NumberNode} left The left number.
 * @param {FactorOperator} operator The operator.
 * @param {NumberNode} right The right number.
 * @returns {MathNode | null} The result. An uneven division gives a fraction, a division by zero gives null.
 */
function combineNumbers(left: NumberNode, operator: FactorOperator, right: NumberNode): MathNode | null {
    const A = left.value;
    const B = right.value;

    if (operator === "*") {
        return number(A * B);
    }

    if (B === 0) {
        return null;
    }

    const ARE_INTEGERS = Number.isInteger(A) && Number.isInteger(B);

    if (Number.isInteger(A / B) || !ARE_INTEGERS) {
        return number(A / B);
    }

    return B < 0 ? fraction(number(-A), number(-B)) : fraction(left, right);
}

/**
 * Multiply or divide numbers and monomials: the coefficients multiply and the exponents add.
 *
 * @param {MathNode} left The left factor.
 * @param {FactorOperator} operator The operator.
 * @param {MathNode} right The right factor.
 * @returns {MathNode | null} The result, null when the two can't be combined.
 */
function combineMonomials(left: MathNode, operator: FactorOperator, right: MathNode): MathNode | null {
    if (left.type === "Monomial" && right.type === "Monomial") {
        if (left.unknown !== right.unknown) {
            return null;
        }

        if (operator === "*") {
            return toMonomial(left.coefficient * right.coefficient, left.unknown, degreeOf(left) + degreeOf(right));
        }

        const QUOTIENT = left.coefficient / right.coefficient;
        const DEGREE = degreeOf(left) - degreeOf(right);
        return Number.isInteger(QUOTIENT) && DEGREE >= 0 ? toMonomial(QUOTIENT, left.unknown, DEGREE) : null;
    }

    if (left.type === "Monomial" && right.type === "Number") {
        if (operator === "*") {
            return toMonomial(left.coefficient * right.value, left.unknown, degreeOf(left));
        }

        const QUOTIENT = left.coefficient / right.value;
        const IS_EVEN = right.value !== 0 && Number.isInteger(QUOTIENT);
        return IS_EVEN ? toMonomial(QUOTIENT, left.unknown, degreeOf(left)) : null;
    }

    if (left.type === "Number" && right.type === "Monomial" && operator === "*") {
        return toMonomial(left.value * right.coefficient, right.unknown, degreeOf(right));
    }

    return null;
}

/**
 * Multiply a fraction by a number: only the numerator is multiplied, k * n/d = (n * k) / d.
 * A fraction that is a whole number is solved first. A negative number puts its minus in front of the fraction.
 *
 * @param {SimpleFraction} fractionNode The fraction.
 * @param {NumberNode} constant The number.
 * @param {boolean} isFractionFirst True when the fraction is the left factor.
 * @returns {Factor[] | null} The factors replacing the two, null when the denominator is zero.
 */
function multiplyFractionByNumber(
    fractionNode: SimpleFraction,
    constant: NumberNode,
    isFractionFirst: boolean
): Factor[] | null {
    const NUMERATOR = fractionNode.numerator.value;
    const DENOMINATOR = fractionNode.denominator.value;

    if (DENOMINATOR === 0) {
        return null;
    }

    if (Number.isInteger(NUMERATOR / DENOMINATOR)) {
        const whole = number(NUMERATOR / DENOMINATOR);

        return isFractionFirst
            ? [{ operator: "*", node: whole }, { operator: "*", node: constant }]
            : [{ operator: "*", node: constant }, { operator: "*", node: whole }];
    }

    const numerator = makeProduct([
        { operator: "*", node: fractionNode.numerator },
        { operator: "*", node: number(Math.abs(constant.value)) }
    ]);
    const product = fraction(numerator, fractionNode.denominator);

    return single(constant.value < 0 ? negative(product) : product);
}

/**
 * Multiply or divide with fractions.
 *
 * A product of fractions multiplies the numerators and the denominators.
 * Dividing by a fraction multiplies by its inverse: a number becomes {k} / {1} first,
 * and a fraction that can still be simplified is simplified before the division.
 *
 * @param {MathNode} left The left factor.
 * @param {FactorOperator} operator The operator.
 * @param {MathNode} right The right factor.
 * @returns {Factor[] | null} The factors replacing the two, null when they can't be combined.
 */
function combineFractions(left: MathNode, operator: FactorOperator, right: MathNode): Factor[] | null {
    if (isSimpleFraction(left) && isSimpleFraction(right)) {
        if (left.denominator.value === 0 || right.denominator.value === 0) {
            return null;
        }

        if (operator === "*") {
            return single(fraction(
                makeProduct([{ operator: "*", node: left.numerator }, { operator: "*", node: right.numerator }]),
                makeProduct([{ operator: "*", node: left.denominator }, { operator: "*", node: right.denominator }])
            ));
        }

        return right.numerator.value === 0
            ? null
            : [{ operator: "*", node: left }, { operator: "*", node: fraction(right.denominator, right.numerator) }];
    }

    if (isSimpleFraction(left) && right.type === "Number") {
        if (operator === "*") {
            return multiplyFractionByNumber(left, right, true);
        }

        if (right.value === 0 || left.denominator.value === 0) {
            return null;
        }

        if (!isFinalFraction(left)) {
            const next = stepFraction(left);
            return next === null ? null : [{ operator: "*", node: next }, { operator: ":", node: right }];
        }

        return [{ operator: "*", node: left }, { operator: "*", node: fraction(number(1), right) }];
    }

    if (left.type === "Number" && isSimpleFraction(right)) {
        if (operator === "*") {
            return multiplyFractionByNumber(right, left, false);
        }

        if (right.denominator.value === 0) {
            return null;
        }

        if (!isFinalFraction(right)) {
            const next = stepFraction(right);
            return next === null ? null : [{ operator: "*", node: left }, { operator: ":", node: next }];
        }

        return [{ operator: "*", node: fraction(left, number(1)) }, { operator: ":", node: right }];
    }

    return null;
}

/**
 * Combine the first two factors of a product.
 *
 * @param {MathNode} left The left factor.
 * @param {FactorOperator} operator The operator between them.
 * @param {MathNode} right The right factor.
 * @returns {Factor[] | null} The factors replacing the two, null when they can't be combined.
 */
function combinePair(left: MathNode, operator: FactorOperator, right: MathNode): Factor[] | null {
    if (operator === "*") {
        const distributed = distribute(left, right);

        if (distributed !== null) {
            return single(distributed);
        }
    }

    if (left.type === "Number" && right.type === "Number") {
        const result = combineNumbers(left, operator, right);
        return result === null ? null : single(result);
    }

    const IS_LEFT_READY = left.type === "Number" || isSettledMonomial(left);
    const IS_RIGHT_READY = right.type === "Number" || isSettledMonomial(right);

    if (IS_LEFT_READY && IS_RIGHT_READY) {
        const result = combineMonomials(left, operator, right);
        return result === null ? null : single(result);
    }

    return combineFractions(left, operator, right);
}

/**
 * Simplify a product.
 *
 * The factors that can still be simplified are solved first, all in the same step.
 * Then the product is reduced left to right, one pair at a time.
 * A fraction of two numbers is left to the pair it belongs to, which decides what happens to it.
 *
 * @param {ProductNode} node The product.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepProduct(node: ProductNode): MathNode | null {
    let hasChanged = false;

    const factors = node.factors.map((factor) => {
        const next = isSimpleFraction(factor.node) ? null : step(factor.node);

        if (next === null) {
            return factor;
        }

        hasChanged = true;
        return { operator: factor.operator, node: next };
    });

    if (hasChanged) {
        return makeProduct(factors);
    }

    const [left, right, ...rest] = node.factors;
    const combined = combinePair(left.node, right.operator, right.node);

    return combined === null ? null : makeProduct([...combined, ...rest]);
}
