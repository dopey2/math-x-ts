import { negative, number } from "../../../src2/model/builders";
import { stepNegative } from "../../../src2/solver/rules/negative";
import { nodeOfType, text } from "../../helpers";


const next = (expression: string) => text(stepNegative(nodeOfType(expression, "Negative")));

describe("stepNegative: in front of a parenthesis", () => {
    it("negates a value", () => {
        expect(next("-(5)")).toBe("-5");
        expect(next("-(-5)")).toBe("5");
        expect(next("-(3x)")).toBe("-3x");
        expect(next("-(-x)")).toBe("x");
        expect(next("-({3} / {2})")).toBe("{-3} / {2}");
    });

    it("gives 0 for the opposite of 0", () => {
        expect(next("-(0)")).toBe("0");
    });

    it("solves the content first and keeps the parenthesis", () => {
        expect(next("-(2 + 3)")).toBe("-(5)");
        expect(next("-(2 - 5)")).toBe("-(-3)");
        expect(next("-(-(3 + 3))")).toBe("-(-(6))");
    });

    it("changes every sign of a simplified sum", () => {
        expect(next("-(x + 2)")).toBe("-x - 2");
        expect(next("-(x - 3)")).toBe("-x + 3");
        expect(next("-(-x ^ 2 + x)")).toBe("x ^ {2} - x");
    });

    it("drops a redundant parenthesis", () => {
        expect(next("-((x + 1))")).toBe("-(x + 1)");
    });
});

describe("stepNegative: in front of anything else", () => {
    it("moves the minus into the numerator of a final fraction", () => {
        expect(next("-{3} / {2}")).toBe("{-3} / {2}");
    });

    it("solves the content and keeps the minus while it is not a value", () => {
        expect(next("-{6} / {4}")).toBe("-{6 : 2} / {4 : 2}");
    });

    it("solves the content and negates it in the same step once it is a value", () => {
        expect(next("-{6 : 2} / {4 : 2}")).toBe("{-3} / {2}");
        expect(next("-{4} / {2}")).toBe("-2");
        expect(next("-{3 * 3} / {2}")).toBe("{-9} / {2}");
    });

    it("has no step when the content is stuck", () => {
        expect(next("-{1} / {0}")).toBe(null);
    });

    it("collapses bare minus signs in one step", () => {
        expect(text(stepNegative(negative(number(-5))))).toBe("5");
        expect(text(stepNegative(negative(negative(number(-5)))))).toBe("-5");
    });
});
