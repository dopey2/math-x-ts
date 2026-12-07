export type TokenType = "number" | "unknown" | "symbol";

export interface Token {
    type: TokenType;
    text: string;
}

const symbols = "+-*:/^(){}";

/**
 * @returns {never} Always throws.
 */
export function parseError(): never {
    throw new Error("Parse error");
}

/**
 * Split an expression into tokens: numbers, unknowns (one letter) and symbols. Spaces are skipped.
 *
 * @param {string} input The expression.
 * @returns {Token[]} The tokens.
 */
export function tokenize(input: string): Token[] {
    const tokens: Token[] = [];
    let index = 0;

    while (index < input.length) {
        const char = input[index];
        const numberMatch = /^\d+(\.\d+)?/.exec(input.slice(index));

        if (/\s/.test(char)) {
            index += 1;
        } else if (numberMatch) {
            tokens.push({ type: "number", text: numberMatch[0] });
            index += numberMatch[0].length;
        } else if (/[a-zA-Z]/.test(char)) {
            tokens.push({ type: "unknown", text: char });
            index += 1;
        } else if (symbols.indexOf(char) !== -1) {
            tokens.push({ type: "symbol", text: char });
            index += 1;
        } else {
            parseError();
        }
    }

    return tokens;
}
