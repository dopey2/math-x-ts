import {
    degree,
    fraction,
    isNegativeLiteral,
    makeProduct,
    makeSum,
    monomial,
    negateLiteral,
    negateTerm,
    negative,
    number,
    orderSum,
    parenthesis,
    power,
    toSignedTerm
} from "../../src2/model/builders";
import { node, text } from "../helpers";


const x = monomial(1, false, "x", null);

describe("number", () => {
    it("turns -0 into 0", () => {
        expect(Object.is(number(-0).value, 0)).toBe(true);
    });
});

describe("monomial", () => {
    it("keeps a written coefficient of one", () => {
        expect(monomial(1, true, "x", null).isCoefficientWritten).toBe(true);
        expect(monomial(-1, true, "x", null).isCoefficientWritten).toBe(true);
    });

    it("drops the written flag for any other coefficient", () => {
        expect(monomial(2, true, "x", null).isCoefficientWritten).toBe(false);
        expect(monomial(0, true, "x", null).isCoefficientWritten).toBe(false);
    });
});

describe("negative", () => {
    it("wraps a sum in a parenthesis", () => {
        expect(text(negative(node("1 + 2")))).toBe("-(1 + 2)");
    });

    it("wraps a product in a parenthesis", () => {
        expect(text(negative(node("2 * 3")))).toBe("-(2 * 3)");
    });

    it("leaves a fraction bare", () => {
        expect(text(negative(node("{3} / {2}")))).toBe("-{3} / {2}");
    });
});

describe("power", () => {
    it("keeps a number or a parenthesis as the base", () => {
        expect(text(power(number(3), number(2)))).toBe("3 ^ {2}");
        expect(text(power(parenthesis(number(3)), number(2)))).toBe("(3) ^ {2}");
    });

    it("wraps any other base in a parenthesis", () => {
        expect(text(power(fraction(number(2), number(3)), number(2)))).toBe("({2} / {3}) ^ {2}");
        expect(text(power(monomial(2, false, "x", null), number(2)))).toBe("(2x) ^ {2}");
    });
});

describe("isNegativeLiteral / negateLiteral", () => {
    it("is true for a negative number or a negative monomial only", () => {
        expect(isNegativeLiteral(number(-2))).toBe(true);
        expect(isNegativeLiteral(monomial(-1, false, "x", null))).toBe(true);
        expect(isNegativeLiteral(number(2))).toBe(false);
        expect(isNegativeLiteral(number(0))).toBe(false);
        expect(isNegativeLiteral(negative(parenthesis(number(2))))).toBe(false);
    });

    it("gives the opposite", () => {
        expect(text(negateLiteral(number(-2)))).toBe("2");
        expect(text(negateLiteral(monomial(3, false, "x", number(2))))).toBe("-3x ^ {2}");
        expect(Object.is((negateLiteral(number(0)) as { value: number }).value, 0)).toBe(true);
    });
});

describe("negateTerm", () => {
    it("negates a number or a monomial", () => {
        expect(text(negateTerm(number(5)))).toBe("-5");
        expect(text(negateTerm(x))).toBe("-x");
    });

    it("negates the first factor of a product", () => {
        expect(text(negateTerm(node("3x * 2")))).toBe("-3x * 2");
    });

    it("normalizes the product again: -(-x) * 3 is 3x", () => {
        expect(text(negateTerm(node("-x * 3")))).toBe("3x");
    });

    it("puts a minus in front of a parenthesis, a fraction or a power", () => {
        expect(text(negateTerm(node("(x + 1)")))).toBe("-(x + 1)");
        expect(text(negateTerm(node("{3} / {2}")))).toBe("-{3} / {2}");
        expect(text(negateTerm(node("(x + 1) ^ 2")))).toBe("-(x + 1) ^ {2}");
    });

    it("wraps anything else in a parenthesis", () => {
        expect(text(negateTerm(node("(x + 1) * 2")))).toBe("-((x + 1) * 2)");
    });
});

describe("toSignedTerm", () => {
    it("moves the minus of a negative literal to the sign", () => {
        const term = toSignedTerm({ sign: "+", node: number(-2) });
        expect(term.sign).toBe("-");
        expect(text(term.node)).toBe("2");
    });

    it("flips a minus sign back to plus", () => {
        const term = toSignedTerm({ sign: "-", node: number(-2) });
        expect(term.sign).toBe("+");
        expect(text(term.node)).toBe("2");
    });

    it("moves the minus in front of a parenthesis to the sign", () => {
        const term = toSignedTerm({ sign: "+", node: node("-(x + 1)") });
        expect(term.sign).toBe("-");
        expect(text(term.node)).toBe("(x + 1)");
    });

    it("leaves a positive term as it is", () => {
        const term = { sign: "+" as const, node: number(2) };
        expect(toSignedTerm(term)).toBe(term);
    });
});

describe("makeProduct", () => {
    it("returns a single factor as it is", () => {
        expect(makeProduct([{ operator: "*", node: x }])).toBe(x);
    });

    it("writes a number times a bare unknown as a monomial, coefficient first", () => {
        expect(text(makeProduct([{ operator: "*", node: number(2) }, { operator: "*", node: x }]))).toBe("2x");
        expect(text(makeProduct([{ operator: "*", node: x }, { operator: "*", node: number(2) }]))).toBe("2x");
    });

    it("keeps a written coefficient of one", () => {
        expect(text(makeProduct([{ operator: "*", node: x }, { operator: "*", node: number(1) }]))).toBe("1x");
    });

    it("merges with a power of the unknown", () => {
        expect(text(makeProduct([{ operator: "*", node: node("x ^ 2") }, { operator: "*", node: number(3) }])))
            .toBe("3x ^ {2}");
    });

    it("doesn't merge a number with a monomial that has a coefficient", () => {
        expect(text(makeProduct([{ operator: "*", node: number(2) }, { operator: "*", node: node("3x") }])))
            .toBe("2 * 3x");
    });

    it("doesn't merge across a division", () => {
        expect(text(makeProduct([
            { operator: "*", node: number(6) },
            { operator: ":", node: number(2) },
            { operator: "*", node: x }
        ]))).toBe("6 : 2 * x");
    });

    it("merges one number only: x * 3 * x is 3x * x", () => {
        expect(text(makeProduct([
            { operator: "*", node: x },
            { operator: "*", node: number(3) },
            { operator: "*", node: x }
        ]))).toBe("3x * x");
    });

    it("flattens a multiplied product", () => {
        const flat = makeProduct([{ operator: "*", node: node("3 * 2") }, { operator: "*", node: number(2) }]);
        expect(text(flat)).toBe("3 * 2 * 2");
        expect(flat.type === "Product" && flat.factors.length).toBe(3);
    });

    it("wraps a divisor product in a parenthesis", () => {
        expect(text(makeProduct([{ operator: "*", node: number(12) }, { operator: ":", node: node("2 * 3") }])))
            .toBe("12 : (2 * 3)");
    });

    it("wraps a sum in a parenthesis", () => {
        expect(text(makeProduct([{ operator: "*", node: number(2) }, { operator: "*", node: node("x + 1") }])))
            .toBe("2 * (x + 1)");
    });

    it("returns a lone sum without a parenthesis", () => {
        expect(text(makeProduct([{ operator: "*", node: node("x + 1") }]))).toBe("x + 1");
    });
});

describe("makeSum", () => {
    it("gives 0 for no term", () => {
        expect(text(makeSum([]))).toBe("0");
    });

    it("returns a single term as it is", () => {
        expect(makeSum([{ sign: "+", node: x }])).toBe(x);
    });

    it("folds the minus of the first term into it", () => {
        expect(text(makeSum([{ sign: "-", node: number(4) }]))).toBe("-4");
        expect(text(makeSum([{ sign: "-", node: x }, { sign: "+", node: number(3) }]))).toBe("-x + 3");
        expect(text(makeSum([{ sign: "-", node: node("(x + 1)") }, { sign: "+", node: number(2) }])))
            .toBe("-(x + 1) + 2");
    });

    it("keeps a negative literal after the first term, for the sign rule", () => {
        expect(text(makeSum([{ sign: "+", node: number(3) }, { sign: "+", node: number(-2) }]))).toBe("3 + (-2)");
    });

    it("splices an added sum", () => {
        const sum = makeSum([{ sign: "+", node: node("3x + 6") }, { sign: "+", node: number(3) }]);
        expect(text(sum)).toBe("3x + 6 + 3");
        expect(sum.type === "Sum" && sum.terms.length).toBe(3);
    });

    it("writes the leading minus of a spliced sum as its sign", () => {
        expect(text(makeSum([{ sign: "+", node: number(5) }, { sign: "+", node: node("-x + 3") }])))
            .toBe("5 - x + 3");
    });

    it("keeps a subtracted sum in a parenthesis", () => {
        expect(text(makeSum([{ sign: "+", node: number(5) }, { sign: "-", node: node("2x - 2") }])))
            .toBe("5 - (2x - 2)");
    });

    it("doesn't reorder the terms", () => {
        expect(text(makeSum([{ sign: "+", node: number(2) }, { sign: "+", node: x }]))).toBe("2 + x");
    });
});

describe("degree", () => {
    it("is 0 for a number", () => {
        expect(degree(node("5"))).toBe(0);
    });

    it("is the power of a monomial", () => {
        expect(degree(node("3x"))).toBe(1);
        expect(degree(node("3x ^ 4"))).toBe(4);
    });

    it("adds up in a product and subtracts in a division", () => {
        expect(degree(node("x * x"))).toBe(2);
        expect(degree(node("x ^ 3 : x"))).toBe(2);
    });

    it("is the highest power of a sum, through parentheses and minus signs", () => {
        expect(degree(node("-(x ^ 2 + x)"))).toBe(2);
    });

    it("multiplies with the exponent of a power", () => {
        expect(degree(node("(x + 1) ^ 3"))).toBe(3);
    });

    it("is the degree of the numerator minus the denominator for a fraction", () => {
        expect(degree(node("{x ^ 2} / {2}"))).toBe(2);
    });
});

describe("orderSum", () => {
    const unordered = (expression: string) => {
        // The parser orders every sum, so the unordered sum is rebuilt from its parts
        const parts = expression.split(" + ").map((part) => ({ sign: "+" as const, node: node(part) }));
        return makeSum(parts);
    };

    it("returns the same node when nothing moves", () => {
        const sum = node("x ^ 2 + 3x + 2");
        expect(orderSum(sum)).toBe(sum);
    });

    it("returns a node that is not a sum as it is", () => {
        expect(orderSum(x)).toBe(x);
    });

    it("orders by decreasing power", () => {
        expect(text(orderSum(unordered("2 + 3x + x ^ 2")))).toBe("x ^ {2} + 3x + 2");
    });

    it("keeps the order of terms of the same power", () => {
        expect(text(orderSum(unordered("2 + 3x + 3 + 2x")))).toBe("3x + 2x + 2 + 3");
    });

    it("doesn't move anything in a sum of numbers", () => {
        const sum = unordered("3 + 1 + 2");
        expect(orderSum(sum)).toBe(sum);
    });

    it("moves a subtracted term first with its minus", () => {
        const sum = makeSum([{ sign: "+", node: number(5) }, { sign: "-", node: x }]);
        expect(text(orderSum(sum))).toBe("-x + 5");
    });

    it("writes the minus of a displaced first term as its sign", () => {
        const sum = makeSum([{ sign: "+", node: number(-2) }, { sign: "+", node: x }]);
        expect(text(orderSum(sum))).toBe("x - 2");
    });
});
