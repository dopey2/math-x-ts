/**
 * Find the greatest common divisor, always positive.
 *
 * @example gcd(15, 20) = 5.
 * @example gcd(-2, 30) = 2.
 *
 * @param {number} a A number.
 * @param {number} b A number.
 * @returns {number} The gcd.
 */
export const gcd = (a: number, b: number): number => {
    a = Math.abs(a);
    b = Math.abs(b);

    if (a === 0) {
        return b;
    }

    return gcd(b % a, a);
};

/**
 * Find the least common multiple.
 *
 * @example lcm(3, 4) = 12.
 * @example lcm(5, 10) = 10.
 *
 * @param {number} a A number.
 * @param {number} b A number.
 * @returns {number} The lcm.
 */
export const lcm = (a: number, b: number): number => {
    return (a * b) / gcd(a, b);
};
