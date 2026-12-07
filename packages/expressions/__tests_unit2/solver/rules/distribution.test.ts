import { distribute } from "../../../src2/solver/rules/distribution";
import { node, text } from "../../helpers";


const next = (left: string, right: string) => text(distribute(node(left), node(right)));

describe("distribute", () => {
    it("distributes a number over a sum, keeping the order of the factors", () => {
        expect(next("2", "(x + 3)")).toBe("2x + 2 * 3");
        expect(next("(x + 3)", "2")).toBe("2x + 3 * 2");
    });

    it("keeps the sign of each term", () => {
        expect(next("2", "(x - 3)")).toBe("2x - 2 * 3");
    });

    it("copies a negative factor as it is", () => {
        expect(next("-2", "(x - 3)")).toBe("-2x - (-2) * 3");
    });

    it("distributes a monomial", () => {
        expect(next("x", "(x + 1)")).toBe("x * x + 1x");
        expect(next("3x", "(2x + 2)")).toBe("3x * 2x + 3x * 2");
        expect(next("x", "(x ^ 2 - x)")).toBe("x * x ^ {2} - x * x");
    });

    it("distributes two sums, the sign of each product is the product of the signs", () => {
        expect(next("(x + 2)", "(x + 3)")).toBe("x * x + 3x + 2x + 2 * 3");
        expect(next("(x - 2)", "(x - 3)")).toBe("x * x - 3x - 2x + 2 * 3");
        expect(next("(x - 1)", "(x + 1)")).toBe("x * x + 1x - 1x - 1 * 1");
        expect(next("(2x + 1)", "(x - 3)")).toBe("2x * x - 2x * 3 + 1x - 1 * 3");
    });

    it("distributes sums of different lengths", () => {
        expect(next("(x ^ 2 + 2x + 1)", "(x + 1)")).toBe("x ^ {2} * x + 1x ^ {2} + 2x * x + 2x * 1 + 1x + 1 * 1");
    });

    it("gives null when no factor is a parenthesis around a simplified sum", () => {
        expect(next("2", "3")).toBeNull();
        expect(next("2", "x")).toBeNull();
        expect(next("2", "(3)")).toBeNull();
    });

    it("gives null when the sum can still be simplified", () => {
        expect(next("2", "(x + x)")).toBeNull();
        expect(next("(1 + 2)", "3")).toBeNull();
    });

    it("gives null when the other factor is not a number, a monomial or a sum", () => {
        expect(next("{3} / {2}", "(x + 1)")).toBeNull();
        expect(next("1x", "(x + 1)")).toBeNull();
    });
});
