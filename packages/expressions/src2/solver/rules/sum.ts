import { fraction, isNegativeLiteral, makeSum, monomial, negateLiteral, number, orderSum } from "../../model/builders";
import { MathNode, MonomialNode, SumNode, Term, TermSign } from "../../model/nodes";
import { isFinalFraction, isSettledMonomial, isSimpleFraction } from "../../model/predicates";
import { isFinalSumInParenthesis, step } from "../step";
import { combineFractionTerms, stepFraction } from "./fraction";


const constantsGroup = "constants";

const flip = (sign: TermSign): TermSign => (sign === "+" ? "-" : "+");

const signed = (sign: TermSign, value: number): number => (sign === "+" ? value : -value);

/**
 * @param {MathNode} node A term.
 * @returns {string | null} The group of like terms the term belongs to: the numbers and fractions together,
 *                          the monomials by unknown and power. Null for a term that can't be combined.
 */
function groupOf(node: MathNode): string | null {
    if (node.type === "Number" || isSimpleFraction(node)) {
        return constantsGroup;
    }

    if (isSettledMonomial(node)) {
        const DEGREE = node.exponent !== null && node.exponent.type === "Number" ? node.exponent.value : 1;
        return `${node.unknown}^${DEGREE}`;
    }

    return null;
}

/**
 * Solve the terms that can still be simplified, all in the same step.
 * A parenthesis around a simplified sum is removed, changing every sign when it is subtracted.
 * A fraction of two numbers is left to the pair it belongs to, which decides what happens to it.
 *
 * @param {Term[]} terms The terms.
 * @returns {MathNode | null} The next step, null when every term is already solved.
 */
function stepTerms(terms: Term[]): MathNode | null {
    let hasChanged = false;
    const nextTerms: Term[] = [];

    terms.forEach((term) => {
        const { node } = term;
        const next = isSimpleFraction(node) ? null : step(node);

        if (next !== null) {
            hasChanged = true;
            nextTerms.push({ sign: term.sign, node: next });
        } else if (node.type === "Parenthesis" && node.content.type === "Sum" && isFinalSumInParenthesis(node)) {
            hasChanged = true;
            node.content.terms.forEach((inner) => {
                nextTerms.push({ sign: term.sign === "+" ? inner.sign : flip(inner.sign), node: inner.node });
            });
        } else {
            nextTerms.push(term);
        }
    });

    return hasChanged ? makeSum(nextTerms) : null;
}

/**
 * The sign rule, as its own step: adding a negative subtracts it, subtracting a negative adds it.
 * 3 + (-2) becomes 3 - 2, and 3 - (-2) becomes 3 + 2.
 *
 * @param {Term[]} terms The terms.
 * @returns {MathNode | null} The next step, null when no term needs the rule.
 */
function applySignRule(terms: Term[]): MathNode | null {
    let hasChanged = false;

    const nextTerms = terms.map((term, index) => {
        if (index === 0 || !isNegativeLiteral(term.node)) {
            return term;
        }

        hasChanged = true;
        return { sign: flip(term.sign), node: negateLiteral(term.node) };
    });

    return hasChanged ? makeSum(nextTerms) : null;
}

/**
 * Add or subtract two like monomials.
 *
 * @param {Term} first The first monomial with its sign.
 * @param {Term} second The second monomial with its sign.
 * @returns {Term[]} The combined monomial, nothing when they cancel out.
 */
function combineMonomialTerms(first: Term, second: Term): Term[] {
    const a = first.node as MonomialNode;
    const b = second.node as MonomialNode;
    const COEFFICIENT = signed(first.sign, a.coefficient) + signed(second.sign, b.coefficient);

    if (COEFFICIENT === 0) {
        return [];
    }

    return [{
        sign: COEFFICIENT < 0 ? "-" : "+",
        node: monomial(Math.abs(COEFFICIENT), false, a.unknown, a.exponent),
    }];
}

/**
 * Add or subtract two numbers or fractions.
 *
 * Next to a number, a fraction is simplified first, then the number is written {k} / {1}.
 * Two fractions are joined or brought to a common denominator as they are.
 *
 * @param {Term} first The first term with its sign.
 * @param {Term} second The second term with its sign.
 * @returns {Term[] | null} The terms replacing the two, null when they can't be combined.
 */
function combineConstantTerms(first: Term, second: Term): Term[] | null {
    const a = first.node;
    const b = second.node;

    if (a.type === "Number" && b.type === "Number") {
        const VALUE = signed(first.sign, a.value) + signed(second.sign, b.value);
        return [{ sign: VALUE < 0 ? "-" : "+", node: number(Math.abs(VALUE)) }];
    }

    if (a.type === "Fraction" && b.type === "Fraction") {
        return combineFractionTerms(first, second);
    }

    const [fractionTerm, numberTerm] = a.type === "Fraction" ? [first, second] : [second, first];
    const fractionNode = fractionTerm.node;
    let nextFraction: Term = fractionTerm;
    let nextNumber: Term = numberTerm;

    if (!isSimpleFraction(fractionNode) || fractionNode.denominator.value === 0) {
        return null;
    }

    if (isFinalFraction(fractionNode)) {
        nextNumber = { sign: numberTerm.sign, node: fraction(numberTerm.node, number(1)) };
    } else {
        const next = stepFraction(fractionNode);

        if (next === null) {
            return null;
        }

        nextFraction = { sign: fractionTerm.sign, node: next };
    }

    return a.type === "Fraction" ? [nextFraction, nextNumber] : [nextNumber, nextFraction];
}

/**
 * Combine like terms: each group (same power of the unknown, or the numbers) combines its first two terms,
 * left to right. The groups are independent, so they share the step.
 * A fraction left alone among the numbers is simplified.
 *
 * @param {Term[]} terms The terms.
 * @returns {MathNode | null} The next step, null when nothing combines.
 */
function combineLikeTerms(terms: Term[]): MathNode | null {
    const groups: { [key: string]: number[] } = {};

    terms.forEach((term, index) => {
        const key = groupOf(term.node);

        if (key !== null) {
            groups[key] = (groups[key] || []).concat(index);
        }
    });

    const replacements: { [index: number]: Term[] } = {};
    let hasChanged = false;

    Object.keys(groups).forEach((key) => {
        const [FIRST, SECOND] = groups[key];

        if (SECOND === undefined) {
            return;
        }

        const combined = key === constantsGroup
            ? combineConstantTerms(terms[FIRST], terms[SECOND])
            : combineMonomialTerms(terms[FIRST], terms[SECOND]);

        if (combined !== null) {
            hasChanged = true;
            replacements[FIRST] = combined.slice(0, 1);
            replacements[SECOND] = combined.slice(1);
        }
    });

    const constants = groups[constantsGroup] || [];

    if (!hasChanged && constants.length === 1) {
        const term = terms[constants[0]];
        const next = term.node.type === "Fraction" ? stepFraction(term.node) : null;

        if (next !== null) {
            hasChanged = true;
            replacements[constants[0]] = [{ sign: term.sign, node: next }];
        }
    }

    if (!hasChanged) {
        return null;
    }

    const nextTerms: Term[] = [];
    terms.forEach((term, index) => nextTerms.push(...(replacements[index] || [term])));
    return makeSum(nextTerms);
}

/**
 * Simplify a sum. The first rule that applies gives the step:
 *
 * 1. the terms that can still be simplified are solved, all in the same step;
 * 2. the sign rule: 3 + (-2) becomes 3 - 2;
 * 3. the terms are ordered by decreasing power of the unknown;
 * 4. like terms are combined, the first two of each group.
 *
 * @param {SumNode} node The sum.
 * @returns {MathNode | null} The next step, null when there is none.
 */
export function stepSum(node: SumNode): MathNode | null {
    const { terms } = node;
    const [first, second, ...rest] = terms;

    // A fraction of numbers followed by a fraction whose denominator is a number:
    // they are brought to a common denominator before the second numerator is computed
    if (isSimpleFraction(first.node) && second.node.type === "Fraction" && !isSimpleFraction(second.node)) {
        const combined = combineFractionTerms(first, second);

        if (combined !== null) {
            return makeSum([...combined, ...rest]);
        }
    }

    const solved = stepTerms(terms);

    if (solved !== null) {
        return solved;
    }

    const withSignRule = applySignRule(terms);

    if (withSignRule !== null) {
        return withSignRule;
    }

    const ordered = orderSum(node);

    if (ordered !== node) {
        return ordered;
    }

    return combineLikeTerms(terms);
}
