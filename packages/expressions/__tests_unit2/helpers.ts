import { MathNode } from "../src2/model/nodes";
import { parseToNode } from "../src2/parser/parser";
import { toString } from "../src2/printer/printer";


/**
 * @param {string} expression An expression.
 * @returns {MathNode} The parsed node, to feed a unit under test.
 */
export const node = (expression: string): MathNode => parseToNode(expression);

/**
 * @param {MathNode | null} value A node, or null.
 * @returns {string | null} The printed node, null stays null.
 */
export const text = (value: MathNode | null): string | null => (value === null ? null : toString(value));

/**
 * Narrow a parsed node to the type a rule expects.
 *
 * @param {string} expression An expression.
 * @param {string} type The expected node type.
 * @returns {MathNode} The parsed node.
 */
export function nodeOfType<T extends MathNode["type"]>(expression: string, type: T): Extract<MathNode, { type: T }> {
    const parsed = parseToNode(expression);

    if (parsed.type !== type) {
        throw new Error(`"${expression}" is a ${parsed.type}, expected a ${type}`);
    }

    return parsed as Extract<MathNode, { type: T }>;
}
