import MathNode, { MathNodeType } from "./MathNode";
import Constant from "./Constant";
import Subtract from "./Subtract";
import BaseOperation from "./BaseOperation";

/**
 * Represent the Addition operation as a math node.
 */
export default class Add extends BaseOperation {

    /**
     * @param {MathNode} left - The left node.
     * @param {MathNode} right - The right node.
     */
    constructor(left: MathNode, right: MathNode) {
        super(left, right, MathNodeType.Add, "+");
    }

    /**
     * Adding a negative number is subtracting it: 2 + (-9) becomes 2 - 9.
     * Also when the -9 wasn't wrapped in parenthesis by the parser, eg: it comes from an earlier step.
     *
     * @inheritDoc
     */
    next(): MathNode {
        if(this.left instanceof Constant && this.right instanceof Constant && this.right.value < 0) {
            return new Subtract(this.left, new Constant(-this.right.value));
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
                if(rightNode.value < 0) {
                    return new Subtract(leftNode, new Constant(Math.abs(rightNode.value)));
                }

                return new Constant(leftNode.value + rightNode.value);
            }

            return new Add(this.left.next(), this.right.next());
        }

        return this;
    };

    /**
     * Return the addition of left and right.
     *
     * @param {number} left The left operand.
     * @param {number} right The right operand.
     * @returns {number} The addition result.
     */
    operation(left: number, right: number): number {
        return left + right;
    }
}
