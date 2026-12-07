import { number } from "../../../src2/model/builders";
import { Term, TermSign } from "../../../src2/model/nodes";
import { combineFractionTerms, stepFraction } from "../../../src2/solver/rules/fraction";
import { node, nodeOfType, text } from "../../helpers";


const next = (expression: string) => text(stepFraction(nodeOfType(expression, "Fraction")));

const term = (sign: TermSign, expression: string): Term => ({ sign, node: node(expression) });

const combine = (first: Term, second: Term) => {
    const combined = combineFractionTerms(first, second);
    return combined === null ? null : combined.map((item) => `${item.sign} ${text(item.node)}`);
};

describe("stepFraction", () => {
    it("gives a whole number when the division is even", () => {
        expect(next("{6} / {3}")).toBe("2");
        expect(next("{5} / {1}")).toBe("5");
        expect(next("{4} / {4}")).toBe("1");
        expect(next("{0} / {5}")).toBe("0");
    });

    it("gives the whole number with its sign in one step", () => {
        expect(next("{12} / {-3}")).toBe("-4");
        expect(next("{-4} / {2}")).toBe("-2");
    });

    it("moves the sign to the numerator", () => {
        expect(next("{3} / {-2}")).toBe("{-3} / {2}");
        expect(next("{-3} / {-2}")).toBe("{3} / {2}");
        expect(next("{-6} / {-4}")).toBe("{6} / {4}");
    });

    it("shows the reduction by the gcd", () => {
        expect(next("{6} / {4}")).toBe("{6 : 2} / {4 : 2}");
        expect(next("{-3} / {6}")).toBe("{-3 : 3} / {6 : 3}");
    });

    it("has no step for an irreducible fraction", () => {
        expect(next("{3} / {2}")).toBe(null);
        expect(next("{-1} / {15}")).toBe(null);
    });

    it("has no step for a denominator of zero", () => {
        expect(next("{1} / {0}")).toBe(null);
        expect(next("{0} / {0}")).toBe(null);
    });

    it("solves the numerator and the denominator together", () => {
        expect(next("{5 + 10} / {2 + 2}")).toBe("{15} / {4}");
        expect(next("{6 : 2} / {4 : 2}")).toBe("{3} / {2}");
        expect(next("{1} / {2 - 2}")).toBe("{1} / {0}");
    });

    it("drops a parenthesis that holds a number", () => {
        expect(next("{(3 + 5)} / {(1 + 1)}")).toBe("{8} / {2}");
    });

    it("turns a fraction of fractions into a division", () => {
        expect(next("{2} / {{7} / {9}}")).toBe("2 : {7} / {9}");
        expect(next("{{1} / {2}} / {3}")).toBe("{1} / {2} : 3");
        expect(next("{{1} / {2}} / {{3} / {4}}")).toBe("{1} / {2} : {3} / {4}");
    });

    it("has no step for a fraction with an unknown", () => {
        expect(next("{x} / {2}")).toBe(null);
    });
});

describe("combineFractionTerms", () => {
    it("joins the numerators over a common denominator", () => {
        expect(combine(term("+", "{4} / {3}"), term("+", "{5} / {3}"))).toEqual(["+ {4 + 5} / {3}"]);
        expect(combine(term("+", "{4} / {3}"), term("-", "{5} / {3}"))).toEqual(["+ {4 - 5} / {3}"]);
    });

    it("keeps the sign of the first fraction outside", () => {
        expect(combine(term("-", "{1} / {2}"), term("-", "{1} / {2}"))).toEqual(["- {1 + 1} / {2}"]);
        expect(combine(term("-", "{1} / {2}"), term("+", "{1} / {2}"))).toEqual(["- {1 - 1} / {2}"]);
    });

    it("keeps a negative numerator in a parenthesis, for the sign rule", () => {
        expect(combine(term("+", "{3} / {6}"), term("+", "{-2} / {6}"))).toEqual(["+ {3 + (-2)} / {6}"]);
    });

    it("brings both fractions to the least common denominator", () => {
        expect(combine(term("+", "{8} / {4}"), term("-", "{10} / {6}")))
            .toEqual(["+ {8 * 3} / {4 * 3}", "- {10 * 2} / {6 * 2}"]);
    });

    it("leaves a fraction that already has the common denominator", () => {
        const first = term("+", "{2} / {6}");
        const combined = combineFractionTerms(first, term("+", "{2} / {2}"));

        expect(combined?.[0].node).toBe(first.node);
        expect(text(combined?.[1].node ?? null)).toBe("{2 * 3} / {2 * 3}");
    });

    it("multiplies a numerator that is not computed yet", () => {
        expect(combine(term("+", "{6} / {4}"), term("+", "{3 * 2} / {2}")))
            .toEqual(["+ {6} / {4}", "+ {3 * 2 * 2} / {2 * 2}"]);
    });

    it("moves a negative denominator to the numerator first", () => {
        expect(combine(term("+", "{1} / {-3}"), term("+", "{1} / {4}"))).toEqual(["+ {-1} / {3}", "+ {1} / {4}"]);
        expect(combine(term("+", "{39} / {24}"), term("+", "{12} / {-24}")))
            .toEqual(["+ {39} / {24}", "+ {-12} / {24}"]);
    });

    it("gives null for a denominator of zero", () => {
        expect(combine(term("+", "{1} / {2}"), term("+", "{1} / {0}"))).toBeNull();
    });

    it("gives null when a denominator is not a number, or a term is not a fraction", () => {
        expect(combine(term("+", "{1} / {2}"), term("+", "{1} / {1 + 1}"))).toBeNull();
        expect(combine(term("+", "{1} / {2}"), { sign: "+", node: number(3) })).toBeNull();
    });
});
