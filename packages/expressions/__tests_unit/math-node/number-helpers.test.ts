import { gcd, lcm } from "../../src/math-node/number-helpers";

describe("gcd", () => {
    it("gcd(15, 20) should be 5", () => {
        expect(gcd(15, 20)).toBe(5);
    });

    it("gcd(-2, 30) should be 2", () => {
        expect(gcd(-2, 30)).toBe(2);
    });

    it("gcd(2, -30) should be 2", () => {
        expect(gcd(2, -30)).toBe(2);
    });

    it("gcd(-2, -30) should be 2", () => {
        expect(gcd(-2, -30)).toBe(2);
    });
});

describe("lcm", () => {
    it("lcm(3, 4) should be 12", () => {
        expect(lcm(3, 4)).toBe(12);
    });

    it("lcm(5, 10) should be 10", () => {
        expect(lcm(5, 10)).toBe(10);
    });

    it("lcm(6, 8) should be 24", () => {
        expect(lcm(6, 8)).toBe(24);
    });

    it("lcm(7, 7) should be 7", () => {
        expect(lcm(7, 7)).toBe(7);
    });

    it("lcm(0, 5) should be 0", () => {
        expect(lcm(0, 5)).toBe(0);
    });
});
