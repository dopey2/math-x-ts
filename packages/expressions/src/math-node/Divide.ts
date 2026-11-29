import MathNode, { MathNodeType } from "./MathNode";
import Constant from "./Constant";
import Fraction from "./Fraction";
import BaseOperation from "./BaseOperation";

/**
 * Represent the division operation as a math node.
 */
export default class Divide extends BaseOperation {

    /**
     * @param {MathNode} left The left node.
     * @param {MathNode} right The right node.
     */
    constructor(left: MathNode, right: MathNode) {
        super(left, right, MathNodeType.Divide, ":");
        this.left = left;
        this.right = right;
    }

    /**
     * A constant divided by a fraction is handled here, since the fraction's own divide()
     * treats the fraction as the dividend: 6 : {3} / {2} becomes {6} / {1} : {3} / {2}.
     *
     * @inheritDoc
     */
    next(): MathNode {
        if(this.left instanceof Constant && this.right instanceof Constant) {
            return this.divideConstants(this.left, this.right);
        }

        if(this.left instanceof Constant && this.right instanceof Fraction) {
            if(!this.right.isAtomic) {
                return new Divide(this.left, this.right.next());
            }

            return new Divide(this.left.toFraction(), this.right);
        }

        // Any other dividend is solved first: (2 + 4) : {3} / {2} becomes 6 : {3} / {2}
        if(this.right instanceof Fraction && !(this.left instanceof Fraction)) {
            return new Divide(this.left.next(), this.right);
        }

        return super.next();
    }

    /**
     * @inheritDoc
     */
    concreteNext(): MathNode {
        if (!this.left.isAtomic || !this.right.isAtomic) {
            const [leftNode, rightNode] = super.getConstantsFromParenthesis();

            if(leftNode instanceof Constant && rightNode instanceof Constant) {
                return this.divideConstants(leftNode, rightNode);
            }

            return new Divide(this.left.next(), this.right.next());
        }

        return this;
    };

    /**
     * Divide 2 constants. An uneven division of integers gives a fraction instead of a decimal:
     * 9 : 4 becomes {9} / {4}. The sign goes in the numerator: 9 : -4 becomes {-9} / {4}.
     *
     * @param {Constant} left The dividend.
     * @param {Constant} right The divisor.
     * @returns {MathNode} A constant, or a fraction when the division isn't even.
     */
    private divideConstants(left: Constant, right: Constant): MathNode {
        // A division by zero is undefined: it stays as it is, so solving stops here
        if(right.value === 0) {
            return new Divide(left, right);
        }

        const IS_UNEVEN = Number.isInteger(left.value)
            && Number.isInteger(right.value)
            && left.value % right.value !== 0;

        if(!IS_UNEVEN) {
            return new Constant(left.value / right.value);
        }

        const SIGN = right.value < 0 ? -1 : 1;
        return new Fraction(new Constant(SIGN * left.value), new Constant(SIGN * right.value));
    }

    /**
     * Return the division between left and right.
     *
     * @param {number} left The left operand.
     * @param {number} right The right operand.
     * @returns {number} The division result.
     */
    operation(left: number, right: number): number {
        return left / right;
    }
}
