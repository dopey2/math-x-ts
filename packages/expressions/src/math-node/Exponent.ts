import MathNode, { MathNodeType, ToStringParam } from "./MathNode";
import Constant from "./Constant";
import Parenthesis from "./Parenthesis";


/**
 * Represent the exponentiation operation as a math node.
 */
export default class Exponent extends MathNode {
    type = MathNodeType.Exponent;

    base: MathNode;
    exponent: MathNode;

    isAtomic = false;

    /**
     * @param {MathNode} base The base.
     * @param {MathNode} exponent The exponent.
     */
    constructor(base: MathNode, exponent: MathNode) {
        super();

        this.base = base;
        this.exponent = exponent;
    }

    /**
     * @inheritDoc
     */
    next() {
        // A number in parenthesis, eg: (-3) ^ 2, is computed directly rather than unwrapped first
        const base = this.base instanceof Parenthesis && this.base.content instanceof Constant
            ? this.base.content
            : this.base;

        if (base instanceof Constant && this.exponent instanceof Constant) {
            return new Constant(base.value ** this.exponent.value);
        } else if (!this.base.isAtomic || !this.exponent.isAtomic) {
            return new Exponent(this.base.next(), this.exponent.next());
        }

        return this;
    };

    /**
     * @inheritDoc
     */
    toJson() {
        return {
            type: this.type,
            base: this.base.toJson(),
            exponent: this.exponent.toJson(),
        };
    };

    /**
     * @inheritDoc
     */
    toString(data?: ToStringParam) {
        // {-3} keeps the sign on the base when parsed back, -3 ^ {2} would mean -(3 ^ 2)
        const base = this.isNegativeConstantBase()
            ? `{${this.base.toString()}}`
            : this.base.toString({ isAfterOperator: data?.isAfterOperator });
        const expo = this.exponent.toString();
        return `${base} ^ {${expo}}`;
    };

    /**
     * @inheritDoc
     */
    toTex(data?: ToStringParam) {
        const base = this.isNegativeConstantBase()
            ? `(${this.base.toTex()})`
            : this.base.toTex({ isAfterOperator: data?.isAfterOperator });
        const expo = this.exponent.toTex();
        return `${base}^{${expo}}`;
    };

    /**
     * @returns {boolean} True when the base is a negative number, eg: (-3) ^ 2.
     */
    private isNegativeConstantBase(): boolean {
        return this.base instanceof Constant && this.base.value < 0;
    }

    /**
     * @inheritDoc
     */
    isEqual(mathNode: MathNode): boolean {
        return (
            mathNode instanceof Exponent
            && this.type === mathNode.type
            && this.base.isEqual(mathNode.base)
            && this.exponent.isEqual(mathNode.exponent)
        );
    }
}
