import { fraction, makeProduct, makeSum, number } from "../../model/builders";
import { gcd, lcm } from "../../model/number-helpers";
import { FractionNode, MathNode, Term } from "../../model/nodes";
import { isSimpleFraction } from "../../model/predicates";
import { step } from "../step";


/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for a number or a fraction of two numbers.
 */
function isNumberOrSimpleFraction(node: MathNode): boolean {
    return node.type === "Number" || isSimpleFraction(node);
}

/**
 * Simplify a fraction on its own.
 *
 * The numerator and the denominator are solved first, together.
 * Then a fraction of two numbers becomes a whole number when the division is even,
 * moves its sign to the numerator, or is reduced as {a : g} / {b : g}.
 * A denominator of zero has no next step.
 *
 * @param {FractionNode} node The fraction.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepFraction(node: FractionNode): MathNode | null {
    if (!isSimpleFraction(node)) {
        const numerator = step(node.numerator);
        const denominator = step(node.denominator);

        if (numerator !== null || denominator !== null) {
            return fraction(numerator ?? node.numerator, denominator ?? node.denominator);
        }

        // A fraction of fractions is a division: {a} / {{b} / {c}} becomes a : {b} / {c}
        const IS_DIVISION = isNumberOrSimpleFraction(node.numerator) && isNumberOrSimpleFraction(node.denominator);

        return IS_DIVISION
            ? makeProduct([{ operator: "*", node: node.numerator }, { operator: ":", node: node.denominator }])
            : null;
    }

    const NUMERATOR = node.numerator.value;
    const DENOMINATOR = node.denominator.value;

    if (DENOMINATOR === 0) {
        return null;
    }

    if (Number.isInteger(NUMERATOR / DENOMINATOR)) {
        return number(NUMERATOR / DENOMINATOR);
    }

    if (DENOMINATOR < 0) {
        return fraction(number(-NUMERATOR), number(-DENOMINATOR));
    }

    const DIVISOR = Number.isInteger(NUMERATOR) && Number.isInteger(DENOMINATOR) ? gcd(NUMERATOR, DENOMINATOR) : 1;

    if (DIVISOR > 1) {
        return fraction(
            makeProduct([{ operator: "*", node: node.numerator }, { operator: ":", node: number(DIVISOR) }]),
            makeProduct([{ operator: "*", node: node.denominator }, { operator: ":", node: number(DIVISOR) }])
        );
    }

    return null;
}

/**
 * @param {FractionNode} node A fraction.
 * @param {number} multiplier The number to multiply the numerator and the denominator by.
 * @returns {FractionNode} {a * m} / {b * m}, or the same fraction when the multiplier is one.
 */
function scale(node: FractionNode, multiplier: number): FractionNode {
    if (multiplier === 1) {
        return node;
    }

    return fraction(
        makeProduct([{ operator: "*", node: node.numerator }, { operator: "*", node: number(multiplier) }]),
        makeProduct([{ operator: "*", node: node.denominator }, { operator: "*", node: number(multiplier) }])
    );
}

/**
 * Add or subtract two fractions whose denominators are numbers.
 *
 * With the same denominator the numerators are joined: {a} / {d} + {b} / {d} gives {a + b} / {d}.
 * Otherwise both are brought to the least common denominator: {a * m} / {b * m}.
 *
 * @param {Term} first The first fraction with its sign.
 * @param {Term} second The second fraction with its sign.
 * @returns {Term[] | null} The terms replacing the two fractions, null when a denominator is zero.
 *                          A negative denominator moves its sign to the numerator first.
 */
export function combineFractionTerms(first: Term, second: Term): Term[] | null {
    const a = first.node;
    const b = second.node;

    if (a.type !== "Fraction" || b.type !== "Fraction") {
        return null;
    }

    if (a.denominator.type !== "Number" || b.denominator.type !== "Number") {
        return null;
    }

    const DENOMINATOR_A = a.denominator.value;
    const DENOMINATOR_B = b.denominator.value;
    const ARE_INTEGERS = Number.isInteger(DENOMINATOR_A) && Number.isInteger(DENOMINATOR_B);

    if (DENOMINATOR_A === 0 || DENOMINATOR_B === 0 || !ARE_INTEGERS) {
        return null;
    }

    // The sign goes in the numerator first: {1} / {-2} becomes {-1} / {2}
    if (DENOMINATOR_A < 0 || DENOMINATOR_B < 0) {
        const nextA = DENOMINATOR_A < 0 ? step(a) : a;
        const nextB = DENOMINATOR_B < 0 ? step(b) : b;

        return nextA === null || nextB === null
            ? null
            : [{ sign: first.sign, node: nextA }, { sign: second.sign, node: nextB }];
    }

    if (DENOMINATOR_A === DENOMINATOR_B) {
        const numerator = makeSum([
            { sign: "+", node: a.numerator },
            { sign: first.sign === second.sign ? "+" : "-", node: b.numerator }
        ]);

        return [{ sign: first.sign, node: fraction(numerator, a.denominator) }];
    }

    const COMMON = lcm(DENOMINATOR_A, DENOMINATOR_B);

    return [
        { sign: first.sign, node: scale(a, COMMON / DENOMINATOR_A) },
        { sign: second.sign, node: scale(b, COMMON / DENOMINATOR_B) }
    ];
}
