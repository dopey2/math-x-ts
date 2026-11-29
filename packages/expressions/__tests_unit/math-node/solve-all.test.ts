import { MathNode, MathNodeType } from "../../src";


/**
 * A node that is never atomic and whose next step is always itself.
 */
class StuckNode extends MathNode {
    type = MathNodeType.Constant;
    isAtomic = false;

    next() {
        return new StuckNode();
    }

    toJson() {
        return { type: "Stuck" };
    }

    toString() {
        return "stuck";
    }

    toTex() {
        return "stuck";
    }

    isEqual(mathNode: MathNode) {
        return mathNode instanceof StuckNode;
    }
}


describe("solveAll", () => {
    it("stops and returns the steps solved so far when a step makes no progress", () => {
        const mathNode = new StuckNode();

        const steps = mathNode.solveAll();
        expect(steps).toEqual([mathNode]);
        expect(steps[steps.length - 1].isAtomic).toBe(false);

        expect(mathNode.solve()).toBe(mathNode);
    });
});
