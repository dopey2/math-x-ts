import { stepParenthesis } from "../../../src2/solver/rules/parenthesis";
import { StepContext } from "../../../src2/solver/step";
import { nodeOfType, text } from "../../helpers";


const next = (expression: string, context: StepContext = {}) => {
    return text(stepParenthesis(nodeOfType(expression, "Parenthesis"), context));
};

describe("stepParenthesis", () => {
    it("drops the parenthesis once the content is a single operand", () => {
        expect(next("(1 + 1)")).toBe("2");
        expect(next("(3 - 5)")).toBe("-2");
        expect(next("(x + x)")).toBe("2x");
        expect(next("({3} / {2} * 2)")).toBe("{3 * 2} / {2}");
    });

    it("keeps the parenthesis while the content is a chain", () => {
        expect(next("(3 + (2 * 3))")).toBe("(3 + 6)");
        expect(next("(2 * 3 * 4)")).toBe("(6 * 4)");
        expect(next("(x + x + 1)")).toBe("(2x + 1)");
    });

    it("drops a parenthesis around a value", () => {
        expect(next("(5)")).toBe("5");
        expect(next("(3x)")).toBe("3x");
    });

    it("drops a parenthesis around a parenthesis", () => {
        expect(next("((x + 1))")).toBe("(x + 1)");
    });

    it("has no step for a simplified sum, the surrounding rule decides", () => {
        expect(next("(x + 1)")).toBe(null);
    });

    it("keeps the parenthesis after a minus", () => {
        expect(next("(2 + 3)", { parent: "negative" })).toBe("(5)");
        expect(next("(3 - 5)", { parent: "negative" })).toBe("(-2)");
    });

    it("has no step for a value after a minus", () => {
        expect(next("(5)", { parent: "negative" })).toBe(null);
    });

    it("drops the parenthesis around a positive number as a base", () => {
        expect(next("(1 + 3)", { parent: "powerBase" })).toBe("4");
    });

    it("keeps the parenthesis around anything else as a base", () => {
        expect(next("(3 - 5)", { parent: "powerBase" })).toBe("(-2)");
        expect(next("(x + x)", { parent: "powerBase" })).toBe("(2x)");
    });

    it("has no step for a value as a base", () => {
        expect(next("(2x)", { parent: "powerBase" })).toBe(null);
    });
});
