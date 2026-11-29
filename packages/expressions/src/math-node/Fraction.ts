import MathNode, { MathNodeType } from "./MathNode";
import Constant from "./Constant";
import Add from "./Add";
import Multiply from "./Multiply";
import Subtract from "./Subtract";
import { gcd, lcm } from "./number-helpers";
import Divide from "./Divide";


export interface ToFraction {
    toFraction: () => Fraction;
}

/**
 * Represent fractions as math node.
 */
export default class Fraction extends MathNode implements ToFraction {
    type = MathNodeType.Fraction;

    /**
     * A fraction is considered as atomic if it is irreducible and not a whole number eg: 5 / 3.
     */
    isAtomic = false;

    private readonly n: MathNode; // numerator up
    private readonly d: MathNode; // denominator -> down

    /**
     * Override an operator.
     *
     * @param {MathNodeType} type The type of the operation.
     * @returns {undefined | (type: MathNodeType) => MathNode} A function that override the operator.
     */
    override = (type: MathNodeType) => {
        return {
            [MathNodeType.Add]: this.add.bind(this),
            [MathNodeType.Subtract]: this.subtract.bind(this),
            [MathNodeType.Multiply]: this.multiply.bind(this),
            [MathNodeType.Divide]: this.divide.bind(this),
        }[type.toString()];
    };
    /**
     * @param {MathNode} n The numerator, (the number at the top).
     * @param {MathNode} d The denominator, (the number on the bottom).
     */
    constructor(n: MathNode, d: MathNode) {
        super();

        this.n = n;
        this.d = d;

        if (this.n instanceof Constant && this.d instanceof Constant) {
            const NUMERATOR = this.n.value;
            const DENOMINATOR = this.d.value;
            const MODULO = NUMERATOR % DENOMINATOR;
            // A negative denominator still needs a step that moves the sign to the numerator
            this.isAtomic = MODULO !== 0 && gcd(NUMERATOR, DENOMINATOR) === 1 && DENOMINATOR > 0;
        }
    }

    /**
     * Move a minus sign into the numerator: -{n} / {d} becomes {-n} / {d}.
     * Only called on atomic fractions, whose numerator is a constant.
     *
     * @returns {Fraction} The fraction with a negated numerator.
     */
    negate(): Fraction {
        return new Fraction(new Constant(-(this.n as Constant).value), this.d);
    }

    /**
     * Aim to solve a fraction with constants numerator and denominator.
     *
     * @param {MathNode} n The numerator.
     * @param {MathNode} d The denominator.
     * @returns {MathNode} The value as a math not.
     */
    private solveForConstant(n: Constant, d: Constant) {
        const NUMERATOR = n.value;
        const DENOMINATOR = d.value;

        // A division by zero is undefined: the fraction stays as it is, so solving stops here
        if (DENOMINATOR === 0) {
            return new Fraction(n, d);
        }

        const QUOTIENT = NUMERATOR / DENOMINATOR;

        if (QUOTIENT === Math.floor(QUOTIENT)) {
            return new Constant(QUOTIENT);
        }

        // The sign goes in the numerator: {1} / {-16} becomes {-1} / {16}, and {-3} / {-2} becomes {3} / {2}
        if (DENOMINATOR < 0) {
            return new Fraction(new Constant(-NUMERATOR), new Constant(-DENOMINATOR));
        }

        const GCD = gcd(NUMERATOR, DENOMINATOR);

        if (GCD > 1) {
            return new Fraction(
                new Divide(n, new Constant(GCD)),
                new Divide(d, new Constant(GCD))
            );
        }

        return new Fraction(n as MathNode, d as MathNode);
    }

    /**
     * @inheritDoc
     */
    next(): MathNode {
        if (this.n instanceof Constant && this.d instanceof Constant) {
            return this.solveForConstant(this.n as Constant, this.d as Constant);
        }

        return new Fraction(this.n.next(), this.d.next());
    };

    /**
     * The functions find a common denominator for 2 fractions.
     * Useful when you want to add 2 fractions with different denominators.
     *
     * @param {Fraction} fractionA A fraction.
     * @param {Fraction} fractionB A fraction.
     * @returns {Fraction[]} An array of both fractions with new denominators.
     */
    private solveDenominatorForConstants(fractionA: Fraction, fractionB: Fraction) {
        if (fractionA.d instanceof Constant && fractionB.d instanceof Constant) {
            const DENOMINATOR_A = fractionA.d.value;
            const DENOMINATOR_B = fractionB.d.value;

            const LCM = lcm(DENOMINATOR_A, DENOMINATOR_B);
            const COMMON_A = LCM / DENOMINATOR_A;
            const COMMON_B = LCM / DENOMINATOR_B;

            const numeratorA = COMMON_A === 1
                ? fractionA.n
                : new Multiply(fractionA.n, new Constant(COMMON_A) as MathNode) as MathNode;

            const numeratorB = COMMON_B === 1
                ? fractionB.n
                : new Multiply(fractionB.n, new Constant(COMMON_B) as MathNode) as MathNode;

            const denominatorA = COMMON_A === 1
                ? new Constant(DENOMINATOR_A)
                : new Multiply(new Constant(DENOMINATOR_A) as MathNode, new Constant(COMMON_A) as MathNode) as MathNode;

            const denominatorB = COMMON_B === 1
                ? new Constant(DENOMINATOR_B)
                : new Multiply(new Constant(DENOMINATOR_B) as MathNode, new Constant(COMMON_B) as MathNode) as MathNode;

            return [
                new Fraction(numeratorA, denominatorA),
                new Fraction(numeratorB, denominatorB)
            ];
        }

        return [
            fractionA,
            fractionB
        ];
    };


    /**
     * The next operands when the operation can't be applied to this fraction yet.
     * The other operand is solved first, this fraction is only stepped (eg: reduced) once the other operand is atomic.
     *
     * @param {MathNode} argument The other operand.
     * @returns {MathNode[]} The next [left, right] operands.
     */
    private nextOperands(argument: MathNode): [MathNode, MathNode] {
        if (!argument.isAtomic) {
            return [this, argument.next()];
        }

        return [this.next(), argument];
    }


    add(constant: Constant): MathNode;

    add(fraction: Fraction): MathNode;
    /**
     * This function override the addition operator for fractions.
     *
     * @param {Constant | Fraction} argument A math node you want to add to the fraction.
     * @returns {MathNode} A new math node.
     */
    add(argument: Constant | Fraction) {
        if(!this.n.isAtomic || !this.d.isAtomic) {
            const left = new Fraction(this.n.next(), this.d.next());
            const right = argument.isAtomic ? argument : argument.next();
            return new Add(
                left,
                right
            );
        }

        if(argument instanceof Constant) {
            if(this.n instanceof Constant && this.d instanceof Constant && !this.isAtomic) {
                return new Add(this.solveForConstant(this.n, this.d), argument);
            }

            return new Add(this, argument.toFraction());
        } else {
            if (this.d instanceof Constant && argument.d instanceof Constant) {
                if (this.d.value === argument.d.value) {
                    const addNumerator = new Add(this.n, argument.n);
                    return new Fraction(addNumerator, this.d);
                } else {
                    const [fractionA, fractionB] = this.solveDenominatorForConstants(this, argument);
                    return new Add(fractionA, fractionB);
                }
            }
        }

        return new Add(...this.nextOperands(argument));
    }


    subtract(constant: Constant): MathNode;

    subtract(fraction: Fraction): MathNode;
    /**
     * This function override the subtraction operator for fractions.
     *
     * @param {Constant | Fraction} argument A math node you want to subtract to the current fraction.
     * @returns {MathNode} A new math node.
     */
    subtract(argument: Constant | Fraction) {
        if(!this.n.isAtomic || !this.d.isAtomic) {
            const left = new Fraction(this.n.next(), this.d.next());
            const right = argument.isAtomic ? argument : argument.next();
            return new Subtract(
                left,
                right
            );
        }


        if(argument instanceof Constant) {
            if(this.n instanceof Constant && this.d instanceof Constant && !this.isAtomic) {
                return new Subtract(this.solveForConstant(this.n, this.d), argument);
            }

            return new Subtract(this, argument.toFraction());
        } else {

            if (this.d instanceof Constant && argument.d instanceof Constant) {
                if (this.d.value === argument.d.value) {
                    const subtractNumerator = new Subtract(this.n, argument.n);
                    return new Fraction(subtractNumerator, this.d);
                } else {
                    const [fractionA, fractionB] = this.solveDenominatorForConstants(this, argument);
                    return new Subtract(fractionA, fractionB);
                }
            }

        }

        return new Subtract(...this.nextOperands(argument));
    };


    multiply(constant: Constant): MathNode;

    multiply(fraction: Fraction): MathNode;
    /**
     * This function override the multiplication for fractions.
     *
     * @param {Constant | Fraction} argument A math node you want to multiply by.
     * @returns {MathNode} A new math node.
     */
    multiply(argument: Constant | Fraction): MathNode {
        if(!this.n.isAtomic || !this.d.isAtomic) {
            const left = new Fraction(this.n.next(), this.d.next());
            const right = argument.isAtomic ? argument : argument.next();
            return new Multiply(
                left,
                right
            );
        }

        if(argument instanceof Constant) {
            if(this.n instanceof Constant && this.d instanceof Constant) {
                const next = this.solveForConstant(this.n, this.d);
                if(next instanceof Constant) {
                    return new Multiply(next, argument);
                }
            }

            return new Fraction(
                new Multiply(this.n, argument),
                this.d
            );
        }

        if (this.d && argument && argument.d) {
            return new Fraction(
                new Multiply(this.n, argument.n) as MathNode,
                new Multiply(this.d, argument.d) as MathNode
            );
        }

        return new Multiply(...this.nextOperands(argument));
    };


    divide(constant: Constant): MathNode;

    divide(fraction: Fraction): MathNode;
    /**
     * This function override the division for fractions.
     *
     * @param {Constant | Fraction} argument A math node you want to divide by.
     * @returns {MathNode} A new math node.
     */
    divide(argument: Constant | Fraction): MathNode {
        if(!this.n.isAtomic || !this.d.isAtomic) {
            const left = new Fraction(this.n.next(), this.d.next());
            const right = argument.isAtomic ? argument : argument.next();
            return new Divide(
                left,
                right
            );
        }

        if(argument instanceof Constant) {
            // A division by zero is undefined: nothing to invert, so solving stops here
            if(argument.value === 0) {
                return new Divide(this, argument);
            }

            // Simplify first: {18} / {2} : 3 becomes 9 : 3 rather than {18} / {2} * {1} / {3}
            if(this.n instanceof Constant && this.d instanceof Constant && !this.isAtomic) {
                return new Divide(this.solveForConstant(this.n, this.d), argument);
            }

            argument = argument.toFraction();
        }

        return new Multiply(
            this,
            new Fraction(argument.d, argument.n)
        );
    }


    /**
     * @returns {number | null} The numerator divided by the denominator,
     * null when they aren't constants or the denominator is zero.
     */
    public numericValue(): number | null {
        if (this.n instanceof Constant && this.d instanceof Constant && this.d.value !== 0) {
            return this.n.value / this.d.value;
        }

        return null;
    }

    /**
     * Return the fraction numerator.
     *
     * @returns {MathNode} The numerator.
     */
    public getNumerator(): MathNode {
        return this.n;
    }

    /**
     * Return the fraction denominator.
     *
     * @returns {MathNode} The denominator.
     */
    public getDenominator(): MathNode {
        return this.d;
    }

    /**
     * @inheritDoc
     */
    toFraction() {
        return this;
    };

    /**
     * @inheritDoc
     */
    toJson() {
        return {
            type: this.type,
            numerator: this.n.toJson(),
            denominator: this.d.toJson(),
        };
    };

    /**
     * @inheritDoc
     */
    toString() {
        return `{${this.n.toString()}} / {${this.d.toString()}}`;
    };

    /**
     * @inheritDoc
     */
    toTex() {
        return `\\frac{${this.n.toTex()}}{${this.d.toTex()}}`;
    };

    /**
     * @inheritDoc
     */
    isEqual(mathNode: MathNode): boolean {
        return (
            mathNode instanceof Fraction
            && this.type === mathNode.type
            && this.n.isEqual(mathNode.n)
            && this.d.isEqual(mathNode.d)
        );
    }
}
