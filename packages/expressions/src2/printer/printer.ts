import { MathNode, MonomialNode } from "../model/nodes";


interface Syntax {
    times: string;
    divide: string;
    fraction: (numerator: string, denominator: string) => string;
    power: (base: string, exponent: string) => string;
    /**
     * A negative number as the base of a power.
     */
    negativeBase: (base: string) => string;
}

const stringSyntax: Syntax = {
    times: " * ",
    divide: " : ",
    fraction: (numerator, denominator) => `{${numerator}} / {${denominator}}`,
    power: (base, exponent) => `${base} ^ {${exponent}}`,
    negativeBase: (base) => `{${base}}`,
};

const texSyntax: Syntax = {
    times: " \\times ",
    divide: " : ",
    fraction: (numerator, denominator) => `\\frac{${numerator}}{${denominator}}`,
    power: (base, exponent) => `${base}^{${exponent}}`,
    negativeBase: (base) => `(${base})`,
};

/**
 * @param {MonomialNode} node A monomial.
 * @param {Syntax} syntax The output syntax.
 * @returns {string} The monomial, eg: "x", "-x", "3x ^ {2}".
 */
function printMonomial(node: MonomialNode, syntax: Syntax): string {
    const IS_COEFFICIENT_SHOWN = node.isCoefficientWritten || Math.abs(node.coefficient) !== 1;
    const sign = node.coefficient < 0 ? "-" : "";
    const coefficient = IS_COEFFICIENT_SHOWN ? `${node.coefficient}` : sign;
    const body = `${coefficient}${node.unknown}`;

    return node.exponent === null ? body : syntax.power(body, print(node.exponent, true, syntax));
}

/**
 * @param {MathNode} node The node to print.
 * @param {boolean} isLeading True when nothing is written before the node in its sum, product or group.
 *                            A negative number or monomial gets a parenthesis when it isn't leading.
 * @param {Syntax} syntax The output syntax.
 * @returns {string} The printed node.
 */
function print(node: MathNode, isLeading: boolean, syntax: Syntax): string {
    switch (node.type) {
        case "Number":
            return node.value < 0 && !isLeading ? `(${node.value})` : `${node.value}`;
        case "Monomial": {
            const text = printMonomial(node, syntax);
            return node.coefficient < 0 && !isLeading ? `(${text})` : text;
        }
        case "Fraction":
            return syntax.fraction(print(node.numerator, true, syntax), print(node.denominator, true, syntax));
        case "Power": {
            const { base } = node;
            const exponent = print(node.exponent, true, syntax);

            if (base.type === "Number" && base.value < 0) {
                return syntax.power(syntax.negativeBase(`${base.value}`), exponent);
            }

            return syntax.power(print(base, isLeading, syntax), exponent);
        }
        case "Negative":
            return `-${print(node.content, true, syntax)}`;
        case "Parenthesis":
            return `(${print(node.content, true, syntax)})`;
        case "Product":
            return node.factors
                .map((factor, index) => {
                    if (index === 0) {
                        return print(factor.node, isLeading, syntax);
                    }

                    const operator = factor.operator === "*" ? syntax.times : syntax.divide;
                    return `${operator}${print(factor.node, false, syntax)}`;
                })
                .join("");
        case "Sum":
            return node.terms
                .map((term, index) => {
                    return index === 0
                        ? print(term.node, isLeading, syntax)
                        : ` ${term.sign} ${print(term.node, false, syntax)}`;
                })
                .join("");
    }
}

/**
 * @param {MathNode} node A node.
 * @returns {string} The normalized string, it parses back to the same node.
 */
export function toString(node: MathNode): string {
    return print(node, true, stringSyntax);
}

/**
 * @param {MathNode} node A node.
 * @returns {string} The node as LaTeX.
 */
export function toTex(node: MathNode): string {
    return print(node, true, texSyntax);
}

/**
 * @param {MathNode} node A node.
 * @returns {object} The structure of the node as JSON.
 */
export function toJson(node: MathNode): object {
    switch (node.type) {
        case "Number":
            return { type: node.type, value: node.value };
        case "Monomial":
            return {
                type: node.type,
                coefficient: node.coefficient,
                isCoefficientWritten: node.isCoefficientWritten,
                unknown: node.unknown,
                exponent: node.exponent === null ? null : toJson(node.exponent),
            };
        case "Fraction":
            return { type: node.type, numerator: toJson(node.numerator), denominator: toJson(node.denominator) };
        case "Power":
            return { type: node.type, base: toJson(node.base), exponent: toJson(node.exponent) };
        case "Negative":
        case "Parenthesis":
            return { type: node.type, content: toJson(node.content) };
        case "Product":
            return {
                type: node.type,
                factors: node.factors.map((factor) => ({ operator: factor.operator, node: toJson(factor.node) })),
            };
        case "Sum":
            return {
                type: node.type,
                terms: node.terms.map((term) => ({ sign: term.sign, node: toJson(term.node) })),
            };
    }
}
