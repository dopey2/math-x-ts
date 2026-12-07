import { evaluate, Expression, parse, solve } from "../src2";


describe("parse", () => {
    it("returns an Expression", () => {
        expect(parse("1 + 1")).toBeInstanceOf(Expression);
    });

    it("throws a parse error on a malformed expression", () => {
        expect(() => parse("2 +")).toThrow("Parse error");
    });
});

describe("Expression: output", () => {
    it("prints the normalized string, which parses back to the same expression", () => {
        const expression = parse("2 - -3 / 2");

        expect(expression.toString()).toBe("2 - {-3} / {2}");
        expect(`${expression}`).toBe("2 - {-3} / {2}");
        expect(parse(expression.toString()).toJson()).toEqual(expression.toJson());
    });

    it("prints LaTeX", () => {
        expect(parse("2 * 3 / 4").toTex()).toBe("2 \\times \\frac{3}{4}");
    });

    it("gives the structure as JSON", () => {
        expect(parse("-3").toJson()).toEqual({ type: "Number", value: -3 });
    });
});

describe("Expression: solving", () => {
    it("solveAll starts with the expression itself", () => {
        const expression = parse("1 + 2 * 3");
        expect(expression.solveAll()[0]).toBe(expression);
    });

    it("solveAllToString gives every step", () => {
        expect(parse("1 + 2 * 3").solveAllToString()).toEqual(["1 + 2 * 3", "1 + 6", "7"]);
        expect(parse("6 : 4").solveAllToString()).toEqual(["6 : 4", "{6} / {4}", "{6 : 2} / {4 : 2}", "{3} / {2}"]);
        expect(parse("2 * (x + 3)").solveAllToString()).toEqual(["2 * (x + 3)", "2x + 2 * 3", "2x + 6"]);
    });

    it("solveAllToTex gives every step as LaTeX", () => {
        expect(parse("6 : 4").solveAllToTex()).toEqual(["6 : 4", "\\frac{6}{4}", "\\frac{6 : 2}{4 : 2}", "\\frac{3}{2}"]);
    });

    it("solveAllToJson gives every step as JSON", () => {
        expect(parse("1 + 1").solveAllToJson()).toEqual([
            {
                type: "Sum",
                terms: [
                    { sign: "+", node: { type: "Number", value: 1 } },
                    { sign: "+", node: { type: "Number", value: 1 } }
                ],
            },
            { type: "Number", value: 2 }
        ]);
    });

    it("gives a single step for an expression with nothing to solve", () => {
        expect(parse("5").solveAllToString()).toEqual(["5"]);
        expect(parse("x + 2").solveAllToString()).toEqual(["x + 2"]);
    });

    it("stops where a division by zero appears", () => {
        expect(parse("2 * 3 + 1 : 0").solveAllToString()).toEqual(["2 * 3 + 1 : 0", "6 + 1 : 0"]);
    });

    it("gives the same steps every time", () => {
        const expression = parse("(x + 1) ^ 2");
        expect(expression.solveAllToString()).toEqual(expression.solveAllToString());
    });

    it("solve gives the last step", () => {
        expect(parse("1 + 2 * 3").solve().toString()).toBe("7");
        expect(solve("(x + 1) ^ 2").toString()).toBe("x ^ {2} + 2x + 1");
    });

    it("next gives the next step, or null when there is none", () => {
        expect(parse("1 + 2 * 3").next()?.toString()).toBe("1 + 6");
        expect(parse("7").next()).toBeNull();
        expect(parse("9 : 0").next()).toBeNull();
    });
});

describe("Expression: isAtomic", () => {
    it("is true when nothing is left to simplify", () => {
        expect(parse("7").isAtomic).toBe(true);
        expect(parse("{3} / {2}").isAtomic).toBe(true);
        expect(parse("x ^ 2 + 1").isAtomic).toBe(true);
    });

    it("is false when the expression can be simplified", () => {
        expect(parse("1 + 1").isAtomic).toBe(false);
        expect(parse("{6} / {4}").isAtomic).toBe(false);
    });

    it("is false when solving is stuck", () => {
        expect(parse("1 / 0").solve().isAtomic).toBe(false);
        expect(parse("x : {3} / {2}").solve().isAtomic).toBe(false);
    });
});

describe("Expression: numericValue and evaluate", () => {
    it("numericValue gives the value of a number or of a fraction of numbers", () => {
        expect(parse("-3").numericValue()).toBe(-3);
        expect(parse("{3} / {2}").numericValue()).toBe(1.5);
        expect(parse("{6} / {4}").numericValue()).toBe(1.5);
    });

    it("numericValue gives null for anything else", () => {
        expect(parse("1 + 1").numericValue()).toBeNull();
        expect(parse("x").numericValue()).toBeNull();
        expect(parse("{1} / {0}").numericValue()).toBeNull();
    });

    it("evaluate gives the value of the last step", () => {
        expect(parse("2 + 3 * 4").evaluate()).toBe(14);
        expect(evaluate("9 : 4")).toBe(2.25);
        expect(evaluate("-6 / 4")).toBe(-1.5);
        expect(evaluate("x - x")).toBe(0);
    });

    it("evaluate gives NaN when the expression doesn't solve to a number", () => {
        expect(evaluate("x + 1")).toBeNaN();
        expect(evaluate("1 / 0")).toBeNaN();
        expect(evaluate("2 * 3 + 1 : 0")).toBeNaN();
    });
});
