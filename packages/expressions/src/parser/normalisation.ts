import { isNumber, isOperator } from "./utils";


const findNextNumberIndex = (symbols: string[], startIndex = 0) => {
    let nextNumberIndex = -1;

    for(let i = startIndex; i < symbols.length && nextNumberIndex === -1; i++) {
        if(isNumber(symbols[i])) {
            nextNumberIndex = i;
        }
    }

    return nextNumberIndex;
};

/**
 * @param {string[]} symbols An array of symbols.
 * @param {number} openIndex The index of an opening "(" or "{".
 * @returns {number} The index of its closing ")" or "}", or -1 when it isn't closed.
 */
const findClosingParenthesisIndex = (symbols: string[], openIndex: number) => {
    const openSymbol = symbols[openIndex];
    const closeSymbol = openSymbol === "{" ? "}" : ")";
    let depth = 0;

    for(let i = openIndex; i < symbols.length; i++) {
        if(symbols[i] === openSymbol) {
            depth++;
        }
        if(symbols[i] === closeSymbol) {
            depth--;
            if(depth === 0) {
                return i;
            }
        }
    }

    return -1;
};

/**
 * An exponent binds tighter than a minus sign: "-3 ^ 2" becomes "-(3 ^ 2)".
 * Only for a sign (at the start, after an operator or an opening bracket), "2 - 3 ^ 2" is a subtraction.
 *
 * @param {string[]} symbols An array of symbols.
 * @param {number} minusIndex The index of a "-".
 * @returns {string[]} The symbols with the power in parenthesis, or unchanged.
 */
const wrapNegativePower = (symbols: string[], minusIndex: number) => {
    const lastSymbol = symbols[minusIndex - 1];
    const IS_SIGN = lastSymbol === undefined || isOperator(lastSymbol) || lastSymbol === "(" || lastSymbol === "{";

    if(!IS_SIGN || !isNumber(symbols[minusIndex + 1]) || symbols[minusIndex + 2] !== "^") {
        return symbols;
    }

    let exponentIndex = minusIndex + 3;
    while(symbols[exponentIndex] === "-") {
        exponentIndex++;
    }
    const EXPONENT_END = isNumber(symbols[exponentIndex])
        ? exponentIndex
        : findClosingParenthesisIndex(symbols, exponentIndex);

    if(EXPONENT_END === -1 || EXPONENT_END >= symbols.length) {
        return symbols;
    }

    return [
        ...symbols.slice(0, minusIndex + 1),
        "(",
        ...symbols.slice(minusIndex + 1, EXPONENT_END + 1),
        ")",
        ...symbols.slice(EXPONENT_END + 1)
    ];
};

/**
 * Surround with bracket negative numbers
 * If at the beginning of the expression ex: "-2 +3" becomes "{-2} + 3"
 * If after operator ex:  "2 * -3" becomes "2 * {-3}"
 * In front of parenthesis after an operator ex: "2 * -(2 + 3)" becomes "2 * {-(2 + 3)}"
 * In front of a power ex: "2 * -3 ^ 2" becomes "2 * {-(3 ^ 2)}"
 * @param {string[]} arr An array of symbols
 */
export const normalizeNegativeNumbers = (arr: string[]) => {
    let symbols = [...arr];

    for(let i = 0; i < symbols.length; i++) {
        if(symbols[i] === "-") {
            symbols = wrapNegativePower(symbols, i);
        }

        const symbol = symbols[i];
        const lastSymbol = symbols[i - 1];
        const nextSymbol = symbols[i + 1];

        if(symbol === '-') {
            // The group doesn't create a node, so it prints back as "2 * -(2 + 3)"
            if(isOperator(lastSymbol) && nextSymbol === "(") {
                const CLOSING_INDEX = findClosingParenthesisIndex(symbols, i + 1);

                if(CLOSING_INDEX !== -1) {
                    symbols = [
                        ...symbols.slice(0, i),
                        "{",
                        ...symbols.slice(i, CLOSING_INDEX + 1),
                        "}",
                        ...symbols.slice(CLOSING_INDEX + 1)
                    ];
                    continue;
                }
            }

            if(
                (isOperator(lastSymbol))
                && !(nextSymbol && (nextSymbol === "("))
            ) {
                // "-{3}" is the same number as "-3"
                if(nextSymbol === "{" && isNumber(symbols[i + 2]) && symbols[i + 3] === "}") {
                    symbols = [...symbols.slice(0, i + 1), symbols[i + 2], ...symbols.slice(i + 4)];
                }

                // A negative exponent keeps its sign inside: "2 ^ -1" becomes "2 ^ {-1}"
                if(lastSymbol === "^" && isNumber(symbols[i + 1])) {
                    symbols = [...symbols.slice(0, i), `-${symbols[i + 1]}`, ...symbols.slice(i + 2)];
                    continue;
                }

                // A negative fraction numerator keeps its sign inside: "2 - -3 / 2" becomes "2 - {-3} / {2}"
                if(isNumber(symbols[i + 1]) && symbols[i + 2] === "/" && lastSymbol !== "^" && lastSymbol !== "/") {
                    symbols = [...symbols.slice(0, i), `-${symbols[i + 1]}`, ...symbols.slice(i + 2)];
                    continue;
                }

                const left = symbols.slice(0, i);

                const NEXT_NUMBER_INDEX = findNextNumberIndex(symbols, i);

                let mid = symbols.slice(i, NEXT_NUMBER_INDEX + 1);
                mid = normalizeNegativeNumbers(mid);

                if(mid.length === 2 && mid[0] === "-" && isNumber(mid[1])) {
                    mid = [mid.join("")];
                }

                const right = symbols.slice(NEXT_NUMBER_INDEX + 1, symbols.length);

                symbols = [...left, '(' , ...mid, ')', ...right];
            }
        }
    }

    return symbols;
};

/**
 * Given the following expression
 *  1 + 2 / 3 + 4
 *  It should return 1 + {2} / {3} + 4
 * @param expression
 */
const normalizeFractions = (symbols: string[]) => {
    // Todo implement this
    return symbols;
};

/**
 * Given the following expression
 *  1 + 2 ^ 3 + 4
 *  It should return 1 + 2 ^ {3} + 4
 * @param expression
 */
const normalizeExponent = (symbols: string[]) => {
    // Todo implement this
    return symbols;
};

export const normalize = (symbols: string[]) => {
    return normalizeExponent(normalizeFractions(normalizeNegativeNumbers(symbols)));
};
