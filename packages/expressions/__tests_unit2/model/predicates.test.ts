import { isFinalFraction, isSettledMonomial, isSimpleFraction, isValue } from "../../src2/model/predicates";
import { node } from "../helpers";


describe("isSimpleFraction", () => {
    it("is true for a fraction of two numbers", () => {
        expect(isSimpleFraction(node("{6} / {4}"))).toBe(true);
        expect(isSimpleFraction(node("{-1} / {0}"))).toBe(true);
    });

    it("is false when a part is not a number", () => {
        expect(isSimpleFraction(node("{3 * 2} / {4}"))).toBe(false);
        expect(isSimpleFraction(node("{x} / {4}"))).toBe(false);
    });

    it("is false for anything else", () => {
        expect(isSimpleFraction(node("6"))).toBe(false);
    });
});

describe("isFinalFraction", () => {
    it("is true for an irreducible fraction", () => {
        expect(isFinalFraction(node("{3} / {2}"))).toBe(true);
        expect(isFinalFraction(node("{-3} / {2}"))).toBe(true);
    });

    it("is false for a reducible fraction", () => {
        expect(isFinalFraction(node("{6} / {4}"))).toBe(false);
    });

    it("is false for a whole number", () => {
        expect(isFinalFraction(node("{4} / {2}"))).toBe(false);
        expect(isFinalFraction(node("{5} / {1}"))).toBe(false);
        expect(isFinalFraction(node("{0} / {5}"))).toBe(false);
    });

    it("is false for a negative or a zero denominator", () => {
        expect(isFinalFraction(node("{3} / {-2}"))).toBe(false);
        expect(isFinalFraction(node("{3} / {0}"))).toBe(false);
    });
});

describe("isSettledMonomial", () => {
    it("is true for a monomial with nothing to simplify", () => {
        expect(isSettledMonomial(node("x"))).toBe(true);
        expect(isSettledMonomial(node("-3x"))).toBe(true);
        expect(isSettledMonomial(node("2x ^ 3"))).toBe(true);
    });

    it("is false for a written coefficient of one or a coefficient of zero", () => {
        expect(isSettledMonomial(node("1x"))).toBe(false);
        expect(isSettledMonomial(node("0x"))).toBe(false);
    });

    it("is false for a power of zero, of one, or not solved yet", () => {
        expect(isSettledMonomial(node("x ^ 0"))).toBe(false);
        expect(isSettledMonomial(node("x ^ 1"))).toBe(false);
        expect(isSettledMonomial(node("x ^ {1 + 1}"))).toBe(false);
    });
});

describe("isValue", () => {
    it("is true for a number, a final fraction or a settled monomial", () => {
        expect(isValue(node("-5"))).toBe(true);
        expect(isValue(node("{3} / {2}"))).toBe(true);
        expect(isValue(node("3x"))).toBe(true);
    });

    it("is false for anything left to simplify", () => {
        expect(isValue(node("{6} / {4}"))).toBe(false);
        expect(isValue(node("1x"))).toBe(false);
        expect(isValue(node("x + 1"))).toBe(false);
        expect(isValue(node("(5)"))).toBe(false);
    });
});
