import { parse, Add, Subtract, Multiply, Constant } from "../../src";


/**
 * Adding a negative number is subtracting it, subtracting a negative number is adding it.
 * The steps must be the same whether the tree comes from the parser or is built directly.
 */
describe("Sign folding", () => {
    it("2 + (-9) built directly gives the same steps as parse('2 + -9')", () => {
        const steps = new Add(new Constant(2), new Constant(-9)).solveAllToString();

        expect(steps).toEqual(["2 + (-9)", "2 - 9", "-7"]);
        expect(steps).toEqual(parse("2 + -9").solveAllToString());
    });

    it("8 - (-3) built directly gives the same steps as parse('8 - -3')", () => {
        const steps = new Subtract(new Constant(8), new Constant(-3)).solveAllToString();

        expect(steps).toEqual(["8 - (-3)", "8 + 3", "11"]);
        expect(steps).toEqual(parse("8 - -3").solveAllToString());
    });

    it("folds a negative number produced by an earlier step", () => {
        const expression = new Add(
            new Multiply(new Constant(2), new Constant(-3)),
            new Multiply(new Constant(5), new Constant(-9))
        );

        expect(expression.solveAllToString()).toEqual([
            "2 * (-3) + 5 * (-9)",
            "-6 + (-45)",
            "-6 - 45",
            "-51"
        ]);
    });

    it("folds when both numbers are negative", () => {
        const steps = new Subtract(new Constant(-8), new Constant(-3)).solveAllToString();

        expect(steps).toEqual(["-8 - (-3)", "-8 + 3", "-5"]);
    });

    it("doesn't fold a negative number on the left", () => {
        const steps = new Add(new Constant(-6), new Constant(4)).solveAllToString();

        expect(steps).toEqual(["-6 + 4", "-2"]);
    });

    it("doesn't fold a multiplication, there is no sign rule step to show", () => {
        const steps = new Multiply(new Constant(2), new Constant(-3)).solveAllToString();

        expect(steps).toEqual(["2 * (-3)", "-6"]);
    });
});
