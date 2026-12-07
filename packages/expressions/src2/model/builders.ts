import {
    Factor,
    FractionNode,
    MathNode,
    MonomialNode,
    NegativeNode,
    NumberNode,
    ParenthesisNode,
    Term
} from "./nodes";


/**
 * @param {number} value The value, -0 becomes 0.
 * @returns {NumberNode} A number.
 */
export function number(value: number): NumberNode {
    return { type: "Number", value: value === 0 ? 0 : value };
}

/**
 * @param {number} coefficient The coefficient.
 * @param {boolean} isCoefficientWritten True to print a coefficient of one, eg: "1x".
 * @param {string} unknown The name of the unknown.
 * @param {MathNode | null} exponent The power of the unknown, null for none.
 * @returns {MonomialNode} A monomial.
 */
export function monomial(
    coefficient: number,
    isCoefficientWritten: boolean,
    unknown: string,
    exponent: MathNode | null
): MonomialNode {
    return {
        type: "Monomial",
        coefficient: coefficient === 0 ? 0 : coefficient,
        isCoefficientWritten: isCoefficientWritten && Math.abs(coefficient) === 1,
        unknown,
        exponent,
    };
}

/**
 * @param {MathNode} numerator The numerator.
 * @param {MathNode} denominator The denominator.
 * @returns {FractionNode} A fraction.
 */
export function fraction(numerator: MathNode, denominator: MathNode): FractionNode {
    return { type: "Fraction", numerator, denominator };
}

/**
 * @param {MathNode} content The content.
 * @returns {ParenthesisNode} A parenthesis.
 */
export function parenthesis(content: MathNode): ParenthesisNode {
    return { type: "Parenthesis", content };
}

/**
 * @param {MathNode} content The content, a sum or a product gets a parenthesis.
 * @returns {NegativeNode} A minus in front of the content.
 */
export function negative(content: MathNode): NegativeNode {
    const IS_CHAIN = content.type === "Sum" || content.type === "Product";
    return { type: "Negative", content: IS_CHAIN ? parenthesis(content) : content };
}

/**
 * @param {MathNode} base The base, anything but a number or a parenthesis gets a parenthesis.
 * @param {MathNode} exponent The exponent.
 * @returns {MathNode} A power.
 */
export function power(base: MathNode, exponent: MathNode): MathNode {
    const IS_OPERAND = base.type === "Number" || base.type === "Parenthesis";
    return { type: "Power", base: IS_OPERAND ? base : parenthesis(base), exponent };
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for a negative number or a monomial with a negative coefficient.
 */
export function isNegativeLiteral(node: MathNode): node is NumberNode | MonomialNode {
    return (node.type === "Number" && node.value < 0) || (node.type === "Monomial" && node.coefficient < 0);
}

/**
 * @param {NumberNode | MonomialNode} node A number or a monomial.
 * @returns {MathNode} The same with the opposite sign.
 */
export function negateLiteral(node: NumberNode | MonomialNode): NumberNode | MonomialNode {
    if (node.type === "Number") {
        return number(-node.value);
    }

    return monomial(-node.coefficient, node.isCoefficientWritten, node.unknown, node.exponent);
}

/**
 * Put a leading minus on a term: the way a subtracted term is written when it comes first in a sum.
 *
 * @param {MathNode} node The term.
 * @returns {MathNode} The term with a leading minus.
 */
export function negateTerm(node: MathNode): MathNode {
    if (node.type === "Number" || node.type === "Monomial") {
        return negateLiteral(node);
    }

    if (node.type === "Product") {
        const first = node.factors[0].node;

        if (first.type === "Number" || first.type === "Monomial") {
            return makeProduct([{ operator: "*", node: negateLiteral(first) }, ...node.factors.slice(1)]);
        }
    }

    if (node.type === "Parenthesis" || node.type === "Fraction" || node.type === "Power") {
        return negative(node);
    }

    return negative(parenthesis(node));
}

/**
 * The opposite of negateTerm: split a term that starts with a minus into a "-" sign and what follows it.
 *
 * @param {Term} term A term.
 * @returns {Term} The same term, with its leading minus moved to the sign when it has one.
 */
export function toSignedTerm(term: Term): Term {
    const { node } = term;
    const flipped = term.sign === "+" ? "-" : "+";

    if (isNegativeLiteral(node)) {
        return { sign: flipped, node: negateLiteral(node) };
    }

    if (node.type === "Negative") {
        return { sign: flipped, node: node.content };
    }

    if (node.type === "Product" && isNegativeLiteral(node.factors[0].node)) {
        return { sign: flipped, node: negateTerm(node) };
    }

    return term;
}

/**
 * @param {MathNode} node A node.
 * @returns {boolean} True for the unknown alone or a power of it, with no coefficient: x, x ^ {2}.
 */
function isBareUnknown(node: MathNode): node is MonomialNode {
    return node.type === "Monomial" && node.coefficient === 1 && !node.isCoefficientWritten;
}

/**
 * Write a number times a bare unknown as a monomial: 2 * x and x * 2 both become 2x.
 *
 * @param {Factor[]} factors The factors.
 * @returns {Factor[]} The factors with the coefficients merged.
 */
function mergeCoefficients(factors: Factor[]): Factor[] {
    const merged: Factor[] = [];
    let index = 0;

    while (index < factors.length) {
        const current = factors[index];
        const next = factors[index + 1];
        let coefficient: MathNode | null = null;
        let unknown: MathNode | null = null;

        if (next && current.operator === "*" && next.operator === "*") {
            if (current.node.type === "Number" && isBareUnknown(next.node)) {
                coefficient = current.node;
                unknown = next.node;
            } else if (isBareUnknown(current.node) && next.node.type === "Number") {
                coefficient = next.node;
                unknown = current.node;
            }
        }

        if (coefficient?.type === "Number" && unknown?.type === "Monomial") {
            merged.push({
                operator: "*",
                node: monomial(coefficient.value, true, unknown.unknown, unknown.exponent),
            });
            index += 2;
        } else {
            merged.push(current);
            index += 1;
        }
    }

    return merged;
}

/**
 * Build a product in its normal form: nested products are flattened, sums get a parenthesis,
 * a number next to a bare unknown becomes its coefficient, a single factor is returned as it is.
 *
 * @param {Factor[]} factors The factors, the first one with "*".
 * @returns {MathNode} The product.
 */
export function makeProduct(factors: Factor[]): MathNode {
    const flat: Factor[] = [];

    factors.forEach((factor) => {
        if (factor.node.type !== "Product") {
            flat.push(factor);
        } else if (factor.operator === "*") {
            factor.node.factors.forEach((inner, index) => {
                flat.push(index === 0 ? { operator: "*", node: inner.node } : inner);
            });
        } else {
            flat.push({ operator: factor.operator, node: parenthesis(factor.node) });
        }
    });

    if (flat.length === 1) {
        return flat[0].node;
    }

    const merged = mergeCoefficients(flat.map((factor) => {
        return factor.node.type === "Sum" ? { operator: factor.operator, node: parenthesis(factor.node) } : factor;
    }));

    return merged.length === 1 ? merged[0].node : { type: "Product", factors: merged };
}

/**
 * Build a sum in its normal form: an added sum is spliced in, a subtracted sum gets a parenthesis,
 * the first term carries its own minus, a single term is returned as it is. The order is kept.
 *
 * @param {Term[]} terms The terms.
 * @returns {MathNode} The sum, 0 when there is no term.
 */
export function makeSum(terms: Term[]): MathNode {
    const flat: Term[] = [];

    terms.forEach((term) => {
        if (term.node.type !== "Sum") {
            flat.push(term);
        } else if (term.sign === "+") {
            term.node.terms.forEach((inner, index) => {
                flat.push(index === 0 ? toSignedTerm(inner) : inner);
            });
        } else {
            flat.push({ sign: "-", node: parenthesis(term.node) });
        }
    });

    if (flat.length === 0) {
        return number(0);
    }

    if (flat[0].sign === "-") {
        flat[0] = { sign: "+", node: negateTerm(flat[0].node) };
    }

    return flat.length === 1 ? flat[0].node : { type: "Sum", terms: flat };
}

/**
 * @param {MathNode} node A node.
 * @returns {number} The power of the unknown the node holds, 0 for a number.
 */
export function degree(node: MathNode): number {
    switch (node.type) {
        case "Number":
            return 0;
        case "Monomial":
            if (node.exponent === null) {
                return 1;
            }

            return node.exponent.type === "Number" ? node.exponent.value : 1;
        case "Fraction":
            return degree(node.numerator) - degree(node.denominator);
        case "Power":
            return node.exponent.type === "Number" ? degree(node.base) * node.exponent.value : degree(node.base);
        case "Negative":
        case "Parenthesis":
            return degree(node.content);
        case "Product":
            return node.factors.reduce((total, factor) => {
                return factor.operator === "*" ? total + degree(factor.node) : total - degree(factor.node);
            }, 0);
        case "Sum":
            return Math.max(...node.terms.map((term) => degree(term.node)));
    }
}

/**
 * Order the terms of a sum by decreasing power of the unknown.
 * Terms of the same power keep their order, a moved term keeps its sign.
 *
 * @param {MathNode} node A node.
 * @returns {MathNode} The ordered sum, or the same node when there is nothing to move.
 */
export function orderSum(node: MathNode): MathNode {
    if (node.type !== "Sum") {
        return node;
    }

    const { terms } = node;
    const ranked = terms.map((term, index) => ({ term, index, degree: degree(term.node) }));
    ranked.sort((a, b) => (b.degree - a.degree) || (a.index - b.index));

    if (ranked.every((entry, index) => entry.index === index)) {
        return node;
    }

    const IS_FIRST_MOVED = ranked[0].index !== 0;

    return makeSum(ranked.map((entry) => {
        return entry.index === 0 && IS_FIRST_MOVED ? toSignedTerm(entry.term) : entry.term;
    }));
}
