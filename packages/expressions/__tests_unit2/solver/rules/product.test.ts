import { stepProduct } from "../../../src2/solver/rules/product";
import { nodeOfType, text } from "../../helpers";


const next = (expression: string) => text(stepProduct(nodeOfType(expression, "Product")));

describe("stepProduct: numbers", () => {
    it("reduces the first pair, left to right", () => {
        expect(next("2 * 3 * 4")).toBe("6 * 4");
        expect(next("8 : 4 : 2")).toBe("2 : 2");
        expect(next("12 : 3 * 2")).toBe("4 * 2");
    });

    it("computes with negative numbers directly", () => {
        expect(next("3 * -2")).toBe("-6");
        expect(next("-5 * -2")).toBe("10");
        expect(next("-6 : -3")).toBe("2");
    });

    it("turns an uneven division into a fraction, the sign in the numerator", () => {
        expect(next("9 : 4")).toBe("{9} / {4}");
        expect(next("6 : 4")).toBe("{6} / {4}");
        expect(next("9 : -4")).toBe("{-9} / {4}");
        expect(next("-9 : 4")).toBe("{-9} / {4}");
    });

    it("divides decimals as decimals", () => {
        expect(next("7.5 : 2")).toBe("3.75");
    });

    it("has no step for a division by zero", () => {
        expect(next("9 : 0")).toBe(null);
        expect(next("0 : 0")).toBe(null);
    });

    it("gives 0 for zero divided by a number", () => {
        expect(next("0 : 5")).toBe("0");
    });
});

describe("stepProduct: pending factors", () => {
    it("solves every pending factor in the same step", () => {
        expect(next("(2 + 3) * (4 + 5)")).toBe("5 * 9");
        expect(next("(3 + (2 * 3)) * 2")).toBe("(3 + 6) * 2");
        expect(next("2 * -(2 + 3)")).toBe("2 * -(5)");
    });

    it("merges a computed coefficient with the unknown", () => {
        expect(next("2 ^ 2 * x")).toBe("4x");
    });

    it("leaves a fraction of numbers alone while another factor is solved", () => {
        expect(next("{6} / {4} * (1 + 1)")).toBe("{6} / {4} * 2");
    });

    it("solves a fraction that is not computed yet", () => {
        expect(next("{5 + 10} / {2 + 3} * 3")).toBe("{15} / {5} * 3");
    });
});

describe("stepProduct: monomials", () => {
    it("multiplies the coefficients and adds the exponents", () => {
        expect(next("x * x")).toBe("x ^ {2}");
        expect(next("3x * 2x")).toBe("6x ^ {2}");
        expect(next("x ^ 2 * x ^ 3")).toBe("x ^ {5}");
        expect(next("2 * 3x")).toBe("6x");
        expect(next("3x * 2")).toBe("6x");
    });

    it("applies the sign rule directly", () => {
        expect(next("-2x * 3x")).toBe("-6x ^ {2}");
        expect(next("-x * -x")).toBe("x ^ {2}");
    });

    it("reduces a chain left to right", () => {
        expect(next("x * x * x")).toBe("x ^ {2} * x");
        expect(next("2x * 3x * x")).toBe("6x ^ {2} * x");
    });

    it("divides a monomial by a number or a like monomial", () => {
        expect(next("6x : 2")).toBe("3x");
        expect(next("6x ^ 2 : 3")).toBe("2x ^ {2}");
        expect(next("6x : 3x")).toBe("2");
        expect(next("x : x")).toBe("1");
        expect(next("x ^ 3 : x")).toBe("x ^ {2}");
    });

    it("has no step for a division that would need a fraction coefficient or a negative power", () => {
        expect(next("3x : 2")).toBe(null);
        expect(next("x : x ^ 2")).toBe(null);
        expect(next("6 : 3x")).toBe(null);
    });

    it("has no step for a division by zero", () => {
        expect(next("x : 0")).toBe(null);
    });

    it("has no step for two different unknowns", () => {
        expect(next("x * y")).toBe(null);
    });
});

describe("stepProduct: fractions", () => {
    it("multiplies the numerator only, written numerator first", () => {
        expect(next("{3} / {2} * 5")).toBe("{3 * 5} / {2}");
        expect(next("5 * {3} / {2}")).toBe("{3 * 5} / {2}");
        expect(next("0 * {3} / {2}")).toBe("{3 * 0} / {2}");
        expect(next("5 * {-3} / {2}")).toBe("{-3 * 5} / {2}");
    });

    it("doesn't reduce the fraction before multiplying", () => {
        expect(next("{10} / {6} * 2")).toBe("{10 * 2} / {6}");
    });

    it("solves a fraction that is a whole number first", () => {
        expect(next("{10} / {5} * 3")).toBe("2 * 3");
        expect(next("3 * {4} / {2}")).toBe("3 * 2");
    });

    it("puts the minus of a negative number in front of the fraction", () => {
        expect(next("-3 * {3} / {2}")).toBe("-{3 * 3} / {2}");
    });

    it("multiplies two fractions part by part, as they are", () => {
        expect(next("{10} / {5} * {3} / {2}")).toBe("{10 * 3} / {5 * 2}");
        expect(next("{1} / {2} * {-3} / {4}")).toBe("{1 * (-3)} / {2 * 4}");
    });

    it("writes a number divided by a final fraction as a fraction first", () => {
        expect(next("6 : {3} / {2}")).toBe("{6} / {1} : {3} / {2}");
        expect(next("6 : {-3} / {2}")).toBe("{6} / {1} : {-3} / {2}");
    });

    it("simplifies the fraction before a division with a number", () => {
        expect(next("6 : {4} / {2}")).toBe("6 : 2");
        expect(next("6 : {6} / {4}")).toBe("6 : {6 : 2} / {4 : 2}");
        expect(next("{18} / {2} : 3")).toBe("9 : 3");
        expect(next("{6} / {4} : 3")).toBe("{6 : 2} / {4 : 2} : 3");
        expect(next("6 : {0} / {2}")).toBe("6 : 0");
    });

    it("multiplies by the inverse", () => {
        expect(next("{3} / {2} : 6")).toBe("{3} / {2} * {1} / {6}");
        expect(next("{5} / {2} : {3} / {8}")).toBe("{5} / {2} * {8} / {3}");
        expect(next("{6} / {1} : {-3} / {2}")).toBe("{6} / {1} * {2} / {-3}");
    });

    it("has no step for a division by zero", () => {
        expect(next("{3} / {2} : 0")).toBe(null);
        expect(next("{3} / {2} : {0} / {5}")).toBe(null);
        expect(next("{1} / {0} * 2")).toBe(null);
        expect(next("6 : {1} / {0}")).toBe(null);
    });

    it("has no step for an unknown with a fraction", () => {
        expect(next("x : {3} / {2}")).toBe(null);
        expect(next("x * {3} / {2}")).toBe(null);
    });
});
