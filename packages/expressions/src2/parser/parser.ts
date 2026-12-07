import {
    fraction,
    isNegativeLiteral,
    makeProduct,
    makeSum,
    monomial,
    negative,
    number,
    orderSum,
    parenthesis,
    power
} from "../model/builders";
import { Factor, FactorOperator, MathNode, Term, TermSign } from "../model/nodes";
import { parseError, Token, tokenize } from "./tokenizer";


/**
 * An operand as it was read, before deciding how it is used.
 * The content of a { } group stays bare as a numerator, a denominator or an exponent,
 * and gets a parenthesis elsewhere when it holds a sum or a product.
 */
interface Operand {
    node: MathNode;
    isGroup: boolean;
}

/**
 * A recursive descent parser. It builds the expression in its normal form:
 *
 * sum      = product (("+" | "-") product)*
 * product  = unary (("*" | ":") unary)*
 * unary    = "-" unary | fraction
 * fraction = power ("/" power)*
 * power    = primary ("^" exponent)?
 * primary  = number | number? unknown ("^" exponent)? | "(" sum ")" | "{" sum "}"
 */
class Parser {
    private readonly tokens: Token[];
    private position = 0;

    /**
     * @param {string} input The expression.
     */
    constructor(input: string) {
        this.tokens = tokenize(input);
    }

    /**
     * @returns {MathNode} The whole expression.
     */
    parse(): MathNode {
        const node = this.parseSum();

        if (this.position !== this.tokens.length) {
            parseError();
        }

        return node;
    }

    /**
     * @param {string} text A symbol.
     * @returns {boolean} True when the next token is this symbol.
     */
    private isNext(text: string): boolean {
        const token = this.tokens[this.position];
        return token !== undefined && token.type === "symbol" && token.text === text;
    }

    /**
     * @param {string} type A token type.
     * @returns {boolean} True when the next token has this type.
     */
    private isNextType(type: Token["type"]): boolean {
        const token = this.tokens[this.position];
        return token !== undefined && token.type === type;
    }

    /**
     * @returns {string} The text of the next token, which is consumed.
     */
    private take(): string {
        const token = this.tokens[this.position];

        if (token === undefined) {
            return parseError();
        }

        this.position += 1;
        return token.text;
    }

    /**
     * @param {string} text The symbol that must come next, it is consumed.
     */
    private expect(text: string): void {
        if (!this.isNext(text)) {
            parseError();
        }

        this.position += 1;
    }

    /**
     * @returns {MathNode} A sum, its terms ordered by decreasing power of the unknown.
     */
    private parseSum(): MathNode {
        const terms: Term[] = [{ sign: "+", node: this.parseProduct(true) }];

        while (this.isNext("+") || this.isNext("-")) {
            const sign = this.take() as TermSign;
            terms.push({ sign, node: this.parseProduct(false) });
        }

        return orderSum(makeSum(terms));
    }

    /**
     * @param {boolean} isLeading True when the product starts a sum.
     * @returns {MathNode} A product.
     */
    private parseProduct(isLeading: boolean): MathNode {
        const factors: Factor[] = [{ operator: "*", node: this.parseUnary(isLeading) }];

        while (this.isNext("*") || this.isNext(":")) {
            const operator = this.take() as FactorOperator;
            factors.push({ operator, node: this.parseUnary(false) });
        }

        return makeProduct(factors);
    }

    /**
     * A minus in front of an operand. Where the minus goes depends on what follows:
     * into a number or a monomial (-2, -x), around a power (-3 ^ 2 is -(3 ^ 2)),
     * in front of a leading fraction (-6 / 4) or into the numerator after an operator (2 - -3 / 2).
     *
     * @param {boolean} isLeading True when the operand starts a sum.
     * @returns {MathNode} The operand.
     */
    private parseUnary(isLeading: boolean): MathNode {
        if (!this.isNext("-")) {
            return this.toOperand(this.parseFraction(this.parsePower()));
        }

        this.take();

        if (this.isNext("-")) {
            return negative(parenthesis(this.parseUnary(false)));
        }

        if (this.isNextType("number")) {
            const VALUE = Number(this.take());

            if (this.isNextType("unknown")) {
                return this.toOperand(this.parseFraction(this.parseMonomial(-VALUE, true)));
            }

            if (this.isNext("^")) {
                this.take();
                return negative(parenthesis(power(number(VALUE), this.parseExponent())));
            }

            if (this.isNext("/")) {
                return isLeading
                    ? negative(this.parseFraction({ node: number(VALUE), isGroup: false }).node)
                    : this.parseFraction({ node: number(-VALUE), isGroup: false }).node;
            }

            return number(-VALUE);
        }

        if (this.isNextType("unknown")) {
            return this.toOperand(this.parseFraction(this.parseMonomial(-1, false)));
        }

        if (this.isNext("(")) {
            const content = this.parseParenthesis();

            if (this.isNext("^")) {
                this.take();
                return negative(power(content, this.parseExponent()));
            }

            if (this.isNext("/")) {
                return isLeading ? negative(this.parseFraction({ node: content, isGroup: false }).node) : parseError();
            }

            return negative(content);
        }

        if (this.isNext("{")) {
            const group = this.parseGroup();

            if (this.isNext("/")) {
                if (isLeading) {
                    return negative(this.parseFraction(group).node);
                }

                return group.node.type === "Number"
                    ? this.parseFraction({ node: number(-group.node.value), isGroup: false }).node
                    : parseError();
            }

            if (this.isNext("^")) {
                this.take();
                return negative(power(this.toBase(group), this.parseExponent()));
            }

            if (group.node.type === "Number" && group.node.value >= 0) {
                return number(-group.node.value);
            }

            return negative(this.toOperand(group));
        }

        return parseError();
    }

    /**
     * @param {Operand} first The operand already read.
     * @returns {Operand} A fraction when a "/" follows, else the operand itself.
     */
    private parseFraction(first: Operand): Operand {
        let operand = first;

        while (this.isNext("/")) {
            this.take();
            operand = { node: fraction(operand.node, this.parsePower().node), isGroup: false };
        }

        return operand;
    }

    /**
     * @returns {Operand} A power when a "^" follows the operand, else the operand itself.
     */
    private parsePower(): Operand {
        const operand = this.parsePrimary();

        if (this.isNext("^")) {
            this.take();
            return { node: power(this.toBase(operand), this.parseExponent()), isGroup: false };
        }

        return operand;
    }

    /**
     * @returns {MathNode} An exponent: an operand, possibly negative.
     */
    private parseExponent(): MathNode {
        if (this.isNext("-")) {
            this.take();

            if (this.isNextType("number")) {
                const VALUE = Number(this.take());
                return this.isNextType("unknown") ? this.parseMonomial(-VALUE, true).node : number(-VALUE);
            }

            if (this.isNextType("unknown")) {
                return this.parseMonomial(-1, false).node;
            }

            if (this.isNext("{")) {
                const group = this.parseGroup();

                return group.node.type === "Number" && group.node.value >= 0
                    ? number(-group.node.value)
                    : negative(this.toOperand(group));
            }

            return parseError();
        }

        return this.parsePower().node;
    }

    /**
     * @returns {Operand} A number, a monomial, a parenthesis or a group.
     */
    private parsePrimary(): Operand {
        if (this.isNextType("number")) {
            const VALUE = Number(this.take());
            return this.isNextType("unknown") ? this.parseMonomial(VALUE, true) : { node: number(VALUE), isGroup: false };
        }

        if (this.isNextType("unknown")) {
            return this.parseMonomial(1, false);
        }

        if (this.isNext("(")) {
            const content = this.parseParenthesis();

            // "(-2)" is the number -2, unless the parenthesis is the base of a power: (-3) ^ 2
            if (isNegativeLiteral(content.content) && !this.isNext("^")) {
                return { node: content.content, isGroup: false };
            }

            return { node: content, isGroup: false };
        }

        if (this.isNext("{")) {
            return this.parseGroup();
        }

        return parseError();
    }

    /**
     * @param {number} coefficient The coefficient already read, 1 or -1 when there is none.
     * @param {boolean} isCoefficientWritten True when a coefficient was read.
     * @returns {Operand} The monomial, the power applies to the unknown only: 3x ^ 2 is 3 times x squared.
     */
    private parseMonomial(coefficient: number, isCoefficientWritten: boolean): Operand {
        const unknown = this.take();
        let exponent: MathNode | null = null;

        if (this.isNext("^")) {
            this.take();
            exponent = this.parseExponent();
        }

        return { node: monomial(coefficient, isCoefficientWritten, unknown, exponent), isGroup: false };
    }

    /**
     * @returns {ParenthesisNode} The parenthesis.
     */
    private parseParenthesis() {
        this.expect("(");
        const content = this.parseSum();
        this.expect(")");
        return parenthesis(content);
    }

    /**
     * @returns {Operand} The content of a { } group.
     */
    private parseGroup(): Operand {
        this.expect("{");
        const content = this.parseSum();
        this.expect("}");
        return { node: content, isGroup: true };
    }

    /**
     * @param {Operand} operand An operand.
     * @returns {MathNode} The operand as a term or a factor: a group holding a chain gets a parenthesis.
     */
    private toOperand(operand: Operand): MathNode {
        const { node } = operand;
        return operand.isGroup && (node.type === "Sum" || node.type === "Product") ? parenthesis(node) : node;
    }

    /**
     * @param {Operand} operand An operand.
     * @returns {MathNode} The operand as the base of a power.
     */
    private toBase(operand: Operand): MathNode {
        const { node } = operand;
        return node.type === "Number" || node.type === "Parenthesis" ? node : parenthesis(node);
    }
}

/**
 * Parse an expression into its normal form.
 *
 * @param {string} input The expression.
 * @returns {MathNode} The parsed expression.
 * @throws {Error} "Parse error" when the expression is malformed.
 */
export function parseToNode(input: string): MathNode {
    return new Parser(input).parse();
}
