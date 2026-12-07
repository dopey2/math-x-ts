import { parseToNode } from "../../src2/parser/parser";
import { toJson } from "../../src2/printer/printer";
import { text } from "../helpers";


const print = (expression: string) => text(parseToNode(expression));

describe("parser: structure", () => {
    it("parses a number", () => {
        expect(parseToNode("42")).toEqual({ type: "Number", value: 42 });
    });

    it("parses a negative number as a number", () => {
        expect(parseToNode("-3")).toEqual({ type: "Number", value: -3 });
    });

    it("parses a flat sum", () => {
        const sum = parseToNode("1 - 2 + 3");
        expect(sum.type === "Sum" && sum.terms.map((term) => term.sign)).toEqual(["+", "-", "+"]);
    });

    it("parses a flat product", () => {
        const product = parseToNode("12 : 3 * 2");
        expect(product.type === "Product" && product.factors.map((factor) => factor.operator)).toEqual(["*", ":", "*"]);
    });

    it("gives products precedence over sums", () => {
        const sum = parseToNode("1 + 2 * 3");
        expect(sum.type === "Sum" && sum.terms[1].node.type).toBe("Product");
    });

    it("parses a monomial", () => {
        expect(parseToNode("3x ^ 2")).toEqual({
            type: "Monomial",
            coefficient: 3,
            isCoefficientWritten: false,
            unknown: "x",
            exponent: { type: "Number", value: 2 },
        });
    });

    it("keeps a written coefficient of one", () => {
        expect(parseToNode("1x")).toMatchObject({ coefficient: 1, isCoefficientWritten: true });
        expect(parseToNode("x")).toMatchObject({ coefficient: 1, isCoefficientWritten: false });
    });

    it("parses -x as a monomial with the coefficient -1", () => {
        expect(parseToNode("-x")).toMatchObject({ type: "Monomial", coefficient: -1 });
    });

    it("keeps a parenthesis as a node, a group around an operand as none", () => {
        expect(parseToNode("(1 + 2)").type).toBe("Parenthesis");
        expect(parseToNode("{2}")).toEqual({ type: "Number", value: 2 });
        expect(parseToNode("{{4} / {2}}").type).toBe("Fraction");
    });

    it("turns a group around a chain into a parenthesis when it is an operand", () => {
        expect(parseToNode("{1 + 2}").type).toBe("Parenthesis");
    });

    it("turns a parenthesis around a negative number into the number", () => {
        expect(parseToNode("(-2)")).toEqual({ type: "Number", value: -2 });
    });

    it("keeps the parenthesis around a negative base", () => {
        const pow = parseToNode("(-3) ^ 2");
        expect(pow.type === "Power" && pow.base.type).toBe("Parenthesis");
    });
});

describe("parser: normalization", () => {
    it("writes fractions and powers with groups", () => {
        expect(print("4 / 2")).toBe("{4} / {2}");
        expect(print("2 ^ 3")).toBe("2 ^ {3}");
    });

    it("binds the fraction bar tighter than a product", () => {
        expect(print("3 * 4 / 2 * 3")).toBe("3 * {4} / {2} * 3");
        expect(print("8 : 4 / 3")).toBe("8 : {4} / {3}");
    });

    it("binds a power tighter than the fraction bar", () => {
        expect(print("2 / 3 ^ 2")).toBe("{2} / {3 ^ {2}}");
    });

    it("groups powers from the right", () => {
        expect(print("2 ^ 3 ^ 2")).toBe("2 ^ {3 ^ {2}}");
    });

    it("groups fraction bars from the left", () => {
        expect(print("1 / 2 / 3")).toBe("{{1} / {2}} / {3}");
    });

    it("shows a group around a chain as a parenthesis when it is a factor", () => {
        expect(print("{1 + 2} * 3")).toBe("(1 + 2) * 3");
        expect(print("2 * {3 * 4}")).toBe("2 * (3 * 4)");
    });

    it("keeps a group bare as a numerator, a denominator or an exponent", () => {
        expect(print("{1 + 2} / {3 + 4}")).toBe("{1 + 2} / {3 + 4}");
        expect(print("2 ^ {1 + 1}")).toBe("2 ^ {1 + 1}");
    });
});

describe("parser: unary minus", () => {
    it("normalizes -0 to 0", () => {
        expect(print("-0")).toBe("0");
    });

    it("wraps a double minus in a parenthesis", () => {
        expect(print("--1")).toBe("-(-1)");
        expect(print("---1")).toBe("-(-(-1))");
    });

    it("puts a negative operand after an operator in a parenthesis", () => {
        expect(print("3 - -2")).toBe("3 - (-2)");
        expect(print("2x * -3x")).toBe("2x * (-3x)");
    });

    it("applies a power before the minus", () => {
        expect(print("-3 ^ 2")).toBe("-(3 ^ {2})");
        expect(print("2 * -3 ^ 2")).toBe("2 * -(3 ^ {2})");
        expect(print("-x ^ 2")).toBe("-x ^ {2}");
    });

    it("keeps the minus in front of a leading fraction", () => {
        expect(print("-6 / 4")).toBe("-{6} / {4}");
        expect(print("-{3} / {2}")).toBe("-{3} / {2}");
    });

    it("moves the minus into the numerator after an operator", () => {
        expect(print("2 - -3 / 2")).toBe("2 - {-3} / {2}");
        expect(print("5 * -{3} / {2}")).toBe("5 * {-3} / {2}");
    });

    it("rejects a minus in front of a group holding an expression, after an operator", () => {
        expect(() => parseToNode("2 - -{3 + 1} / {2}")).toThrow("Parse error");
    });

    it("moves the minus into a group holding a number", () => {
        expect(print("2 ^ -{1}")).toBe("2 ^ {-1}");
        expect(print("{-5}")).toBe("-5");
    });
});

describe("parser: implicit products and ordering", () => {
    it("writes a number times the unknown as a monomial", () => {
        expect(print("2 * x")).toBe("2x");
        expect(print("x * 2")).toBe("2x");
        expect(print("x ^ 2 * 3")).toBe("3x ^ {2}");
    });

    it("doesn't merge two unknowns or a number with a monomial", () => {
        expect(print("x * x")).toBe("x * x");
        expect(print("2 * 3x")).toBe("2 * 3x");
    });

    it("orders every sum by decreasing power", () => {
        expect(print("2 + 3x + x ^ 2")).toBe("x ^ {2} + 3x + 2");
        expect(print("3x * (2 + 2x)")).toBe("3x * (2x + 2)");
        expect(print("{1 + x} / {2}")).toBe("{x + 1} / {2}");
    });

    it("moves a subtracted term first with its sign", () => {
        expect(print("5 - x")).toBe("-x + 5");
        expect(print("2 - (1 + x)")).toBe("-(x + 1) + 2");
    });

    it("doesn't reorder numbers", () => {
        expect(print("2 + 3 * 4")).toBe("2 + 3 * 4");
    });
});

describe("parser: isometry", () => {
    const expressions = [
        "--1", "-3 ^ 2", "2 - -3 / 2", "-6 / 4", "(-3) ^ 2", "{-3} ^ 2", "2 * -(2 + 3)",
        "(3 + 5) / (1 + 1)", "2 - (1 + x)", "x * 3 * x", "2 - -x * 3", "1 - (x + 1) ^ 2", "{1 + 2} * 3"
    ];

    expressions.forEach((expression) => {
        it(`"${expression}" parses back to the same node from its printed form`, () => {
            const parsed = parseToNode(expression);
            expect(toJson(parseToNode(text(parsed) as string))).toEqual(toJson(parsed));
        });
    });
});

describe("parser: errors", () => {
    const malformed = [
        "", "()", "{}", "-", "+ 3", "* 3", "2 +", "2 ^", "x ^", "2 /", "2 + * 3", "(3}", "{3 + 4)", "(2 + 3", "2 + 3)",
        "2 3", "x 2", "2 ^ ^ 3", "7 . 5"
    ];

    malformed.forEach((expression) => {
        it(`"${expression}" throws a parse error`, () => {
            expect(() => parseToNode(expression)).toThrow("Parse error");
        });
    });
});
