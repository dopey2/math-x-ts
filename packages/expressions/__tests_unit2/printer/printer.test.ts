import { fraction, monomial, negative, number, parenthesis, power } from "../../src2/model/builders";
import { MathNode } from "../../src2/model/nodes";
import { toJson, toString, toTex } from "../../src2/printer/printer";
import { node } from "../helpers";


const sum = (...nodes: MathNode[]): MathNode => ({
    type: "Sum",
    terms: nodes.map((item) => ({ sign: "+", node: item })),
});

const product = (...nodes: MathNode[]): MathNode => ({
    type: "Product",
    factors: nodes.map((item) => ({ operator: "*", node: item })),
});

describe("toString", () => {
    it("prints a negative number bare when it leads", () => {
        expect(toString(number(-2))).toBe("-2");
        expect(toString(sum(number(-2), number(5)))).toBe("-2 + 5");
        expect(toString(product(number(-2), number(5)))).toBe("-2 * 5");
    });

    it("prints a negative number in a parenthesis after an operator", () => {
        expect(toString(sum(number(3), number(-2)))).toBe("3 + (-2)");
        expect(toString(product(number(3), number(-2)))).toBe("3 * (-2)");
    });

    it("treats the first factor of a later term as not leading", () => {
        expect(toString(sum(number(1), product(number(-2), number(3))))).toBe("1 + (-2) * 3");
    });

    it("starts again inside a parenthesis, a fraction and an exponent", () => {
        expect(toString(product(number(2), parenthesis(sum(number(-1), number(3)))))).toBe("2 * (-1 + 3)");
        expect(toString(sum(number(1), fraction(number(-3), number(2))))).toBe("1 + {-3} / {2}");
        expect(toString(power(number(2), number(-1)))).toBe("2 ^ {-1}");
    });

    it("prints a monomial with its coefficient first", () => {
        expect(toString(monomial(1, false, "x", null))).toBe("x");
        expect(toString(monomial(-1, false, "x", null))).toBe("-x");
        expect(toString(monomial(1, true, "x", null))).toBe("1x");
        expect(toString(monomial(-1, true, "x", null))).toBe("-1x");
        expect(toString(monomial(0, false, "x", null))).toBe("0x");
        expect(toString(monomial(3, false, "x", number(2)))).toBe("3x ^ {2}");
    });

    it("prints a negative monomial in a parenthesis after an operator", () => {
        expect(toString(sum(monomial(1, false, "x", null), monomial(-2, false, "x", null)))).toBe("x + (-2x)");
    });

    it("prints a negative number as the base of a power in a group", () => {
        expect(toString(power(number(-3), number(2)))).toBe("{-3} ^ {2}");
        expect(toString(power(parenthesis(number(-3)), number(2)))).toBe("(-3) ^ {2}");
    });

    it("prints a minus in front of its content, without a parenthesis after an operator", () => {
        expect(toString(negative(parenthesis(number(5))))).toBe("-(5)");
        expect(toString(product(number(2), negative(parenthesis(number(5)))))).toBe("2 * -(5)");
        expect(toString(negative(number(-5)))).toBe("--5");
    });

    it("prints the division sign", () => {
        expect(toString(node("8 : 4 : 2"))).toBe("8 : 4 : 2");
    });
});

describe("toTex", () => {
    it("prints a fraction with \\frac", () => {
        expect(toTex(node("{1 + 1} / {2}"))).toBe("\\frac{1 + 1}{2}");
    });

    it("prints a product with \\times and a division with :", () => {
        expect(toTex(node("2 * 3 : 4"))).toBe("2 \\times 3 : 4");
    });

    it("prints a power without spaces", () => {
        expect(toTex(node("2 ^ {1 + 1}"))).toBe("2^{1 + 1}");
        expect(toTex(node("3x ^ 2"))).toBe("3x^{2}");
    });

    it("prints a negative base in a parenthesis", () => {
        expect(toTex(node("{-3} ^ 2"))).toBe("(-3)^{2}");
        expect(toTex(node("(-3) ^ 2"))).toBe("(-3)^{2}");
    });

    it("prints parentheses and minus signs like the string", () => {
        expect(toTex(node("2 * -(3 ^ 2)"))).toBe("2 \\times -(3^{2})");
        expect(toTex(node("x - -2"))).toBe("x - (-2)");
    });
});

describe("toJson", () => {
    it("gives the structure of a sum", () => {
        expect(toJson(node("x - 2"))).toEqual({
            type: "Sum",
            terms: [
                {
                    sign: "+",
                    node: { type: "Monomial", coefficient: 1, isCoefficientWritten: false, unknown: "x", exponent: null },
                },
                { sign: "-", node: { type: "Number", value: 2 } }
            ],
        });
    });

    it("gives the structure of a product, a fraction, a power, a minus and a parenthesis", () => {
        expect(toJson(node("2 : -(3)"))).toEqual({
            type: "Product",
            factors: [
                { operator: "*", node: { type: "Number", value: 2 } },
                {
                    operator: ":",
                    node: { type: "Negative", content: { type: "Parenthesis", content: { type: "Number", value: 3 } } },
                }
            ],
        });
        expect(toJson(node("{1} / {2 ^ 3}"))).toEqual({
            type: "Fraction",
            numerator: { type: "Number", value: 1 },
            denominator: { type: "Power", base: { type: "Number", value: 2 }, exponent: { type: "Number", value: 3 } },
        });
    });

    it("tells 1x from x", () => {
        expect(toJson(node("1x"))).not.toEqual(toJson(node("x")));
    });
});
