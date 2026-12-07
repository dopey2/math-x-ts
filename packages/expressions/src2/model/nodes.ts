/**
 * The data model of an expression.
 *
 * Nodes are plain immutable data: every step builds new nodes, nothing is mutated.
 * Sums and products are flat sequences, so a step can regroup, reorder or combine their parts freely.
 */

/**
 * A number, eg: 2, -3, 0.5. A negative number carries its own sign.
 */
export interface NumberNode {
    type: "Number";
    value: number;
}

/**
 * A coefficient times a power of an unknown, eg: x, -x, 3x, 2x ^ {3}.
 */
export interface MonomialNode {
    type: "Monomial";
    coefficient: number;
    /**
     * True when a coefficient of one is written, eg: "1x" or "-1x". Always false for other coefficients.
     */
    isCoefficientWritten: boolean;
    unknown: string;
    /**
     * Null when the unknown has no written power, eg: 3x.
     */
    exponent: MathNode | null;
}

/**
 * A fraction, eg: {3} / {2}.
 */
export interface FractionNode {
    type: "Fraction";
    numerator: MathNode;
    denominator: MathNode;
}

/**
 * A power, eg: 3 ^ {2}. A power of the unknown alone is a monomial.
 */
export interface PowerNode {
    type: "Power";
    base: MathNode;
    exponent: MathNode;
}

/**
 * A minus in front of something that is not a number or a monomial, eg: -(2 + 3), -{3} / {2}.
 */
export interface NegativeNode {
    type: "Negative";
    content: MathNode;
}

/**
 * A parenthesis, eg: (2 + 3).
 */
export interface ParenthesisNode {
    type: "Parenthesis";
    content: MathNode;
}

export type FactorOperator = "*" | ":";

/**
 * One factor of a product with the operator in front of it. The first factor always has "*".
 */
export interface Factor {
    operator: FactorOperator;
    node: MathNode;
}

/**
 * A chain of multiplications and divisions read left to right, eg: 12 : 3 * 2.
 */
export interface ProductNode {
    type: "Product";
    factors: Factor[];
}

export type TermSign = "+" | "-";

/**
 * One term of a sum with the sign in front of it. The first term always has "+":
 * a leading minus belongs to the term itself (-2, -x, -(...)).
 */
export interface Term {
    sign: TermSign;
    node: MathNode;
}

/**
 * A chain of additions and subtractions, eg: x ^ {2} - 2x + 1.
 */
export interface SumNode {
    type: "Sum";
    terms: Term[];
}

export type MathNode =
    | NumberNode
    | MonomialNode
    | FractionNode
    | PowerNode
    | NegativeNode
    | ParenthesisNode
    | ProductNode
    | SumNode;
