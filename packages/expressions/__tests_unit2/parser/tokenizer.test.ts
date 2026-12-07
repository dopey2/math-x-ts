import { tokenize } from "../../src2/parser/tokenizer";


const texts = (input: string) => tokenize(input).map((token) => token.text);

describe("tokenize", () => {
    it("splits numbers and symbols", () => {
        expect(texts("12 + 3*4")).toEqual(["12", "+", "3", "*", "4"]);
    });

    it("skips spaces", () => {
        expect(texts("  1   +\t2 ")).toEqual(["1", "+", "2"]);
    });

    it("gives no token for an empty input", () => {
        expect(tokenize("")).toEqual([]);
    });

    it("reads a decimal number as one token", () => {
        expect(tokenize("7.5")).toEqual([{ type: "number", text: "7.5" }]);
    });

    it("reads each letter as an unknown", () => {
        expect(tokenize("2x")).toEqual([{ type: "number", text: "2" }, { type: "unknown", text: "x" }]);
        expect(texts("xy")).toEqual(["x", "y"]);
    });

    it("reads every operator and bracket", () => {
        expect(texts("+-*:/^(){}")).toEqual(["+", "-", "*", ":", "/", "^", "(", ")", "{", "}"]);
        expect(tokenize("^")[0].type).toBe("symbol");
    });

    it("throws a parse error on an unknown character", () => {
        expect(() => tokenize("2 $ 3")).toThrow("Parse error");
    });

    it("throws a parse error on a decimal point without digits around it", () => {
        expect(() => tokenize("7.")).toThrow("Parse error");
        expect(() => tokenize(".5")).toThrow("Parse error");
    });
});
