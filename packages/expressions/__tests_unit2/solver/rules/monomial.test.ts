import { stepMonomial } from "../../../src2/solver/rules/monomial";
import { nodeOfType, text } from "../../helpers";


const next = (expression: string) => text(stepMonomial(nodeOfType(expression, "Monomial")));

describe("stepMonomial", () => {
    it("drops a written coefficient of one", () => {
        expect(next("1x")).toBe("x");
        expect(next("-1x")).toBe("-x");
    });

    it("turns a coefficient of zero into 0", () => {
        expect(next("0x")).toBe("0");
        expect(next("0x ^ 2")).toBe("0");
    });

    it("turns a power of zero into the coefficient", () => {
        expect(next("x ^ 0")).toBe("1");
        expect(next("3x ^ 0")).toBe("3");
    });

    it("drops a power of one", () => {
        expect(next("x ^ 1")).toBe("x");
        expect(next("3x ^ 1")).toBe("3x");
    });

    it("solves the exponent first", () => {
        expect(next("x ^ {1 + 1}")).toBe("x ^ {2}");
        expect(next("1x ^ {1 + 1}")).toBe("1x ^ {2}");
    });

    it("has no step for a settled monomial", () => {
        expect(next("x")).toBe(null);
        expect(next("-3x")).toBe(null);
        expect(next("2x ^ 3")).toBe(null);
    });
});
