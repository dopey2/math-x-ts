import { makeSum, monomial, number } from "../../../src2/model/builders";
import { SumNode } from "../../../src2/model/nodes";
import { stepSum } from "../../../src2/solver/rules/sum";
import { node, nodeOfType, text } from "../../helpers";


const next = (expression: string) => text(stepSum(nodeOfType(expression, "Sum")));

describe("stepSum: numbers", () => {
    it("combines the first pair, left to right", () => {
        expect(next("1 + 2 + 3 + 4")).toBe("3 + 3 + 4");
        expect(next("10 - 3 - 2")).toBe("7 - 2");
        expect(next("-2 + 5")).toBe("3");
    });

    it("gives a negative number with its sign", () => {
        expect(next("5 - 9")).toBe("-4");
        expect(next("0 - 5")).toBe("-5");
        expect(next("-10 - 6")).toBe("-16");
    });

    it("gives 0 when the numbers cancel out", () => {
        expect(next("5 - 5")).toBe("0");
    });
});

describe("stepSum: pending terms", () => {
    it("solves every pending term in the same step, before combining", () => {
        expect(next("2 * 3 + 4 * 5")).toBe("6 + 20");
        expect(next("10 - 2 * 3 + 1")).toBe("10 - 6 + 1");
        expect(next("2x + 2 * 1 + 3")).toBe("2x + 2 + 3");
    });

    it("drops a parenthesis that becomes a number", () => {
        expect(next("2 - (3 - 5)")).toBe("2 - (-2)");
        expect(next("-(12 + 3) - (12 - 7)")).toBe("-(15) - 5");
    });

    it("removes a parenthesis around a simplified sum", () => {
        expect(next("x + (x + 1)")).toBe("x + x + 1");
    });

    it("changes every sign of a subtracted parenthesis", () => {
        expect(next("x ^ 2 - (2x - 1)")).toBe("x ^ {2} - 2x + 1");
    });

    it("solves the content of a parenthesis before removing it", () => {
        expect(next("3x - (2x - 2 * 1) + 6")).toBe("3x - (2x - 2) + 6");
    });

    it("splices an added distribution and keeps a subtracted one in a parenthesis", () => {
        expect(next("3 * (x + 2) - 2 * (x - 1)")).toBe("3x + 3 * 2 - (2x - 2 * 1)");
    });

    it("splices the sum given by a minus in front of a parenthesis", () => {
        expect(next("-(x - 3) + 5")).toBe("-x + 3 + 5");
    });

    it("has no step when a term is stuck", () => {
        expect(next("6 + 1 : 0")).toBe(null);
    });
});

describe("stepSum: sign rule", () => {
    it("turns adding a negative into a subtraction", () => {
        expect(next("3 + -2")).toBe("3 - 2");
        expect(next("x + -2x")).toBe("x - 2x");
        expect(next("-2 + -3")).toBe("-2 - 3");
    });

    it("turns subtracting a negative into an addition", () => {
        expect(next("3 - -2")).toBe("3 + 2");
        expect(next("x - -x")).toBe("x + x");
    });

    it("comes after the pending terms", () => {
        expect(next("2 * 3 + -2")).toBe("6 + (-2)");
    });

    it("comes before a fraction is combined", () => {
        expect(next("{1} / {2} + -1")).toBe("{1} / {2} - 1");
    });
});

describe("stepSum: ordering", () => {
    const x = (coefficient: number) => monomial(coefficient, false, "x", null);

    it("orders the terms as a step of its own", () => {
        const sum = makeSum([{ sign: "+", node: x(6) }, { sign: "+", node: number(2) }, { sign: "-", node: x(4) }]);
        expect(text(stepSum(sum as SumNode))).toBe("6x - 4x + 2");
    });

    it("applies the sign rule before ordering", () => {
        const sum = makeSum([{ sign: "+", node: number(2) }, { sign: "+", node: x(1) }, { sign: "+", node: number(-3) }]);
        expect(text(stepSum(sum as SumNode))).toBe("2 + x - 3");
    });

    it("solves the pending terms before ordering", () => {
        const sum = makeSum([{ sign: "+", node: number(2) }, { sign: "+", node: node("x * x") }]);
        expect(text(stepSum(sum as SumNode))).toBe("2 + x ^ {2}");
    });
});

describe("stepSum: like terms", () => {
    it("combines like monomials", () => {
        expect(next("2x + 3x")).toBe("5x");
        expect(next("5x - 2x")).toBe("3x");
        expect(next("x ^ 2 + x ^ 2")).toBe("2x ^ {2}");
    });

    it("doesn't write a coefficient of one", () => {
        expect(next("3x - 4x")).toBe("-x");
        expect(next("3x - 2x")).toBe("x");
    });

    it("writes a negative result after the first term as a subtraction", () => {
        expect(next("x ^ 2 + x - 3x")).toBe("x ^ {2} - 2x");
    });

    it("removes a group that cancels out", () => {
        expect(next("x - x")).toBe("0");
        expect(next("3x - 3x + 2")).toBe("2");
        expect(next("x ^ 2 + 3x - 3x + 1")).toBe("x ^ {2} + 1");
        expect(next("x - x - 2")).toBe("-2");
    });

    it("combines the first two terms of each group, the groups share the step", () => {
        expect(next("x + x + x")).toBe("2x + x");
        expect(next("x + x + x + 1 + 2")).toBe("2x + x + 3");
        expect(next("2x ^ 3 - x ^ 3 + x - 3x + 4")).toBe("x ^ {3} - 2x + 4");
    });

    it("keeps different unknowns apart", () => {
        expect(next("x + y")).toBe(null);
        expect(next("x + y + x")).toBe("2x + y");
    });

    it("has no step for a simplified polynomial", () => {
        expect(next("x + 2")).toBe(null);
        expect(next("x ^ 2 - 2x + 1")).toBe(null);
    });
});

describe("stepSum: fractions", () => {
    it("writes a number next to a final fraction as a fraction", () => {
        expect(next("{4} / {3} + 6")).toBe("{4} / {3} + {6} / {1}");
        expect(next("1 - {5} / {2}")).toBe("{1} / {1} - {5} / {2}");
    });

    it("simplifies a fraction next to a number first", () => {
        expect(next("{4} / {2} + 6")).toBe("2 + 6");
        expect(next("8 - {6} / {4}")).toBe("8 - {6 : 2} / {4 : 2}");
        expect(next("1 + {1} / {-2}")).toBe("1 + {-1} / {2}");
    });

    it("combines two fractions as they are", () => {
        expect(next("{4} / {3} + {5} / {3}")).toBe("{4 + 5} / {3}");
        expect(next("{8} / {4} + {10} / {6}")).toBe("{8 * 3} / {4 * 3} + {10 * 2} / {6 * 2}");
        expect(next("{2} / {2} + {1} / {2}")).toBe("{2 + 1} / {2}");
    });

    it("solves a fraction that is not computed yet", () => {
        expect(next("{3 + 2} / {6} + {1} / {6}")).toBe("{5} / {6} + {1} / {6}");
        expect(next("{8 * 6} / {5 * 6} + {10 * 5} / {6 * 5}")).toBe("{48} / {30} + {50} / {30}");
    });

    it("leaves a fraction of numbers alone while another term is solved", () => {
        expect(next("{6} / {4} + ({3} / {2} * 2)")).toBe("{6} / {4} + {3 * 2} / {2}");
    });

    it("brings a second fraction to the common denominator before its numerator is computed", () => {
        expect(next("{6} / {4} + {3 * 2} / {2}")).toBe("{6} / {4} + {3 * 2 * 2} / {2 * 2}");
        expect(next("{6} / {4} + {6 * 2} / {4}")).toBe("{6 + 6 * 2} / {4}");
    });

    it("combines the first pair of three fractions", () => {
        expect(next("{3} / {6} + {2} / {6} + {1} / {6}")).toBe("{3 + 2} / {6} + {1} / {6}");
    });

    it("simplifies a fraction left alone next to an unknown", () => {
        expect(next("x + {4} / {2}")).toBe("x + 2");
        expect(next("x + {6} / {4}")).toBe("x + {6 : 2} / {4 : 2}");
    });

    it("has no step for a denominator of zero", () => {
        expect(next("1 + {1} / {0}")).toBe(null);
        expect(next("{1} / {2} + {1} / {0}")).toBe(null);
    });
});
