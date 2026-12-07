import { number } from "../../src2/model/builders";
import { isFinal, isFinalSumInParenthesis, step, stepRoot } from "../../src2/solver/step";
import { node, text } from "../helpers";


describe("step", () => {
    it("has no step for a number", () => {
        expect(step(number(5))).toBeNull();
    });

    it("picks the rule from the type of the node", () => {
        expect(text(step(node("1x")))).toBe("x");
        expect(text(step(node("{6} / {3}")))).toBe("2");
        expect(text(step(node("3 ^ 2")))).toBe("9");
        expect(text(step(node("-(5)")))).toBe("-5");
        expect(text(step(node("(1 + 1)")))).toBe("2");
        expect(text(step(node("2 * 3")))).toBe("6");
        expect(text(step(node("2 + 3")))).toBe("5");
    });

    it("passes the context to a parenthesis", () => {
        expect(text(step(node("(2 + 3)"), { parent: "negative" }))).toBe("(5)");
    });

    it("doesn't change the node it is given", () => {
        const sum = node("1 + 2 * 3");
        const before = JSON.stringify(sum);
        step(sum);
        expect(JSON.stringify(sum)).toBe(before);
    });
});

describe("isFinal", () => {
    it("is true for a value", () => {
        expect(isFinal(node("5"))).toBe(true);
        expect(isFinal(node("{-3} / {2}"))).toBe(true);
        expect(isFinal(node("-3x ^ 2"))).toBe(true);
    });

    it("is true for a simplified polynomial", () => {
        expect(isFinal(node("x ^ 2 - 2x + 1"))).toBe(true);
        expect(isFinal(node("x + {1} / {2}"))).toBe(true);
    });

    it("is false while something can be simplified", () => {
        expect(isFinal(node("1 + 1"))).toBe(false);
        expect(isFinal(node("x + x"))).toBe(false);
        expect(isFinal(node("{6} / {4}"))).toBe(false);
        expect(isFinal(node("(x + 1)"))).toBe(false);
        expect(isFinal(node("x + 3 * 4"))).toBe(false);
    });

    it("is false when solving is stuck", () => {
        expect(isFinal(node("{1} / {0}"))).toBe(false);
        expect(isFinal(node("1 + {1} / {0}"))).toBe(false);
        expect(isFinal(node("9 : 0"))).toBe(false);
        expect(isFinal(node("x : {3} / {2}"))).toBe(false);
    });
});

describe("isFinalSumInParenthesis", () => {
    it("is true for a parenthesis around a simplified sum", () => {
        expect(isFinalSumInParenthesis(node("(x + 1)"))).toBe(true);
    });

    it("is false for a sum that can be simplified, a value or a bare sum", () => {
        expect(isFinalSumInParenthesis(node("(1 + 2)"))).toBe(false);
        expect(isFinalSumInParenthesis(node("(x + x)"))).toBe(false);
        expect(isFinalSumInParenthesis(node("(3x)"))).toBe(false);
        expect(isFinalSumInParenthesis(node("x + 1"))).toBe(false);
    });
});

describe("stepRoot", () => {
    it("removes a parenthesis around the whole simplified sum", () => {
        expect(step(node("(x + 2)"))).toBeNull();
        expect(text(stepRoot(node("(x + 2)")))).toBe("x + 2");
    });

    it("gives the same step as step otherwise", () => {
        expect(text(stepRoot(node("1 + 2 * 3")))).toBe("1 + 6");
        expect(stepRoot(node("x + 2"))).toBeNull();
        expect(stepRoot(node("9 : 0"))).toBeNull();
    });
});
