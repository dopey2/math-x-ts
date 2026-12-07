import { MathNode } from "./model/nodes";
import { isSimpleFraction } from "./model/predicates";
import { toJson, toString, toTex } from "./printer/printer";
import { isFinal, stepRoot } from "./solver/step";


const MAX_STEPS = 1000;

/**
 * An expression at one step of its solution.
 */
export default class Expression {
    /**
     * The data of the expression.
     */
    public readonly node: MathNode;

    /**
     * @param {MathNode} node The data of the expression.
     */
    constructor(node: MathNode) {
        this.node = node;
    }

    /**
     * True when nothing is left to simplify: a number, an irreducible fraction or a simplified polynomial.
     * False when the expression can still be simplified, or when solving is stuck (eg: a division by zero).
     *
     * @returns {boolean} True when the expression is fully simplified.
     */
    get isAtomic(): boolean {
        return isFinal(this.node);
    }

    /**
     * @returns {Expression | null} The next step, null when there is none.
     */
    next(): Expression | null {
        const next = stepRoot(this.node);

        // A step that changes nothing would repeat forever: solving stops instead
        if (next === null || toString(next) === toString(this.node)) {
            return null;
        }

        return new Expression(next);
    }

    /**
     * @returns {Expression[]} Every step, step 0 being this expression.
     */
    solveAll(): Expression[] {
        const steps: Expression[] = [this];
        let next = this.next();

        while (next !== null && steps.length < MAX_STEPS) {
            steps.push(next);
            next = next.next();
        }

        return steps;
    }

    /**
     * @returns {string[]} Every step as a string.
     */
    solveAllToString(): string[] {
        return this.solveAll().map((expression) => expression.toString());
    }

    /**
     * @returns {string[]} Every step as LaTeX.
     */
    solveAllToTex(): string[] {
        return this.solveAll().map((expression) => expression.toTex());
    }

    /**
     * @returns {object[]} Every step as JSON.
     */
    solveAllToJson(): object[] {
        return this.solveAll().map((expression) => expression.toJson());
    }

    /**
     * @returns {Expression} The last step.
     */
    solve(): Expression {
        const steps = this.solveAll();
        return steps[steps.length - 1];
    }

    /**
     * @returns {number | null} The value of a number or of a fraction of two numbers, null for anything else.
     */
    numericValue(): number | null {
        const { node } = this;

        if (node.type === "Number") {
            return node.value;
        }

        if (isSimpleFraction(node) && node.denominator.value !== 0) {
            return node.numerator.value / node.denominator.value;
        }

        return null;
    }

    /**
     * @returns {number} The value of the last step, NaN when it doesn't solve to a number.
     */
    evaluate(): number {
        return this.solve().numericValue() ?? NaN;
    }

    /**
     * @returns {string} The normalized string, it parses back to the same expression.
     */
    toString(): string {
        return toString(this.node);
    }

    /**
     * @returns {string} The expression as LaTeX.
     */
    toTex(): string {
        return toTex(this.node);
    }

    /**
     * @returns {object} The structure of the expression as JSON.
     */
    toJson(): object {
        return toJson(this.node);
    }
}
