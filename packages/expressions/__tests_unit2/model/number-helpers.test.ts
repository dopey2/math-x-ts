import { gcd, lcm } from "../../src2/model/number-helpers";


describe("gcd", () => {
    it("gcd(15, 20) should be 5", () => {
        expect(gcd(15, 20)).toBe(5);
    });

    it("is always positive", () => {
        expect(gcd(-2, 30)).toBe(2);
        expect(gcd(2, -30)).toBe(2);
        expect(gcd(-2, -30)).toBe(2);
    });

    it("gcd with zero is the other number", () => {
        expect(gcd(0, 5)).toBe(5);
        expect(gcd(5, 0)).toBe(5);
    });

    it("gcd of coprime numbers is 1", () => {
        expect(gcd(9, 4)).toBe(1);
    });
});

describe("lcm", () => {
    it("lcm(3, 4) should be 12", () => {
        expect(lcm(3, 4)).toBe(12);
    });

    it("lcm(6, 8) should be 24", () => {
        expect(lcm(6, 8)).toBe(24);
    });

    it("lcm of a number and its multiple is the multiple", () => {
        expect(lcm(5, 10)).toBe(10);
    });

    it("is always positive", () => {
        expect(lcm(-3, 4)).toBe(12);
        expect(lcm(3, -4)).toBe(12);
        expect(lcm(-3, -4)).toBe(12);
    });
});
