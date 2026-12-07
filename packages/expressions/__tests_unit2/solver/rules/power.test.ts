import { stepPower } from "../../../src2/solver/rules/power";
import { nodeOfType, text } from "../../helpers";


const next = (expression: string) => text(stepPower(nodeOfType(expression, "Power")));

describe("stepPower", () => {
    it("computes a power of a number", () => {
        expect(next("3 ^ 2")).toBe("9");
        expect(next("3 ^ 0")).toBe("1");
        expect(next("2 ^ 1")).toBe("2");
        expect(next("0 ^ 3")).toBe("0");
        expect(next("2 ^ -1")).toBe("0.5");
    });

    it("computes a power of a negative base", () => {
        expect(next("{-3} ^ 2")).toBe("9");
        expect(next("(-3) ^ 2")).toBe("9");
        expect(next("{-2} ^ 3")).toBe("-8");
        expect(next("{-1} ^ 0")).toBe("1");
    });

    it("solves the base and the exponent together", () => {
        expect(next("2 ^ {2 + 2}")).toBe("2 ^ {4}");
        expect(next("(1 + 3) ^ {2 * 3}")).toBe("4 ^ {6}");
        expect(next("(2 ^ 2) ^ 3")).toBe("4 ^ {3}");
        expect(next("2 ^ {2 ^ 2}")).toBe("2 ^ {4}");
    });

    it("keeps the parenthesis of a base that becomes negative", () => {
        expect(next("(3 - 5) ^ 2")).toBe("(-2) ^ {2}");
    });

    it("computes a power of a monomial", () => {
        expect(next("(2x) ^ 2")).toBe("4x ^ {2}");
        expect(next("(x ^ 2) ^ 3")).toBe("x ^ {6}");
        expect(next("(-x) ^ 2")).toBe("x ^ {2}");
        expect(next("(-x) ^ 3")).toBe("-x ^ {3}");
        expect(next("(2x) ^ 0")).toBe("1");
    });

    it("writes a power of a sum as a product", () => {
        expect(next("(x + 3) ^ 2")).toBe("(x + 3) * (x + 3)");
        expect(next("(x + 1) ^ 3")).toBe("(x + 1) * (x + 1) * (x + 1)");
    });

    it("handles a sum to the power zero and one", () => {
        expect(next("(x + 1) ^ 0")).toBe("1");
        expect(next("(x + 1) ^ 1")).toBe("(x + 1)");
    });

    it("applies a power of a fraction to both parts", () => {
        expect(next("({2} / {3}) ^ 2")).toBe("{2 ^ {2}} / {3 ^ {2}}");
        expect(next("({2} / {3}) ^ 0")).toBe("1");
    });

    it("has no step for an exponent with an unknown", () => {
        expect(next("2 ^ x")).toBe(null);
    });

    it("has no step for a negative power of a monomial or a sum", () => {
        expect(next("(2x) ^ -1")).toBe(null);
        expect(next("(x + 1) ^ -1")).toBe(null);
    });
});
