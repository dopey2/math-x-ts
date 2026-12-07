/**
 * @param {number} a A number.
 * @param {number} b A number.
 * @returns {number} The greatest common divisor, always positive.
 */
export function gcd(a: number, b: number): number {
    let x = Math.abs(a);
    let y = Math.abs(b);

    while (y !== 0) {
        const REST = x % y;
        x = y;
        y = REST;
    }

    return x;
}

/**
 * @param {number} a A number.
 * @param {number} b A number.
 * @returns {number} The least common multiple, always positive.
 */
export function lcm(a: number, b: number): number {
    return Math.abs(a * b) / gcd(a, b);
}
