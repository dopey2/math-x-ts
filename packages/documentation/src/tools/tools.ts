import { MathNode, MathNodeType } from "@math-x-ts/expressions";


const getMermaidForType = (jsonNode, nodeName: string) => {
    if(jsonNode.type === MathNodeType.Constant) {
        return `leaf${nodeName}["${jsonNode.value}"]`;
    }

    if(jsonNode.type === MathNodeType.Variable) {
        return `leaf${nodeName}["${jsonNode.name}"]`;
    }

    if(jsonNode.type === MathNodeType.Equal) {
        return `node${nodeName}["Equal"]`;
    }
    if(jsonNode.type === MathNodeType.Add) {
        return `node${nodeName}["Add"]`;
    }
    if(jsonNode.type === MathNodeType.Subtract) {
        return `node${nodeName}["Subtract"]`;
    }
    if(jsonNode.type === MathNodeType.Multiply) {
        return `node${nodeName}["Multiply"]`;
    }
    if(jsonNode.type === MathNodeType.Divide) {
        return `node${nodeName}["Divide"]`;
    }
    if(jsonNode.type === MathNodeType.Fraction) {
        return `node${nodeName}["Fraction"]`;
    }
    if(jsonNode.type === MathNodeType.Exponent) {
        return `node${nodeName}["Exponent"]`;
    }
    if(jsonNode.type === MathNodeType.Parenthesis) {
        return `node${nodeName}["Parenthesis"]`;
    }
    if(jsonNode.type === MathNodeType.Negative) {
        return `node${nodeName}["Negative"]`;
    }
};

const buildMermaidJs = (jsonNode: any, nodeName = "node") => {


    if(jsonNode.type === MathNodeType.Constant) {
        return `leaf${nodeName}["${jsonNode.value}"];`;
    }

    if(jsonNode.type === MathNodeType.Variable) {
        return `leaf${nodeName}["${jsonNode.name}"];`;
    }

    const binaryOperations = [
        MathNodeType.Add,
        MathNodeType.Subtract,
        MathNodeType.Multiply,
        MathNodeType.Divide,
        MathNodeType.Equal
    ];

    if(binaryOperations.includes(jsonNode.type)) {
        let node = `
           ${getMermaidForType(jsonNode, nodeName)} --> ${getMermaidForType(jsonNode.left, `${nodeName}-l`)};
           ${getMermaidForType(jsonNode, nodeName)} --> ${getMermaidForType(jsonNode.right, `${nodeName}-r`)};
           `;

        if (jsonNode.left.type !== MathNodeType.Constant) {
            node = `${node}
               ${buildMermaidJs(jsonNode.left, `${nodeName}-l`)}   
            `;
        }

        if (jsonNode.right.type !== MathNodeType.Constant) {
            node = `${node}
               ${buildMermaidJs(jsonNode.right, `${nodeName}-r`)}   
            `;
        }

        return node;
    }

    if(jsonNode.type === MathNodeType.Fraction) {
        let node = `
           ${getMermaidForType(jsonNode, nodeName)} --> ${getMermaidForType(jsonNode.numerator, `${nodeName}-n`)};
           ${getMermaidForType(jsonNode, nodeName)} --> ${getMermaidForType(jsonNode.denominator, `${nodeName}-d`)};
           `;

        if (jsonNode.numerator.type !== MathNodeType.Constant) {
            node = `${node}
               ${buildMermaidJs(jsonNode.numerator, `${nodeName}-n`)}   
            `;
        }

        if (jsonNode.denominator.type !== MathNodeType.Constant) {
            node = `${node}
               ${buildMermaidJs(jsonNode.denominator, `${nodeName}-d`)}   
            `;
        }

        return node;
    }

    if(jsonNode.type === MathNodeType.Exponent) {
        let node = `
           ${getMermaidForType(jsonNode, nodeName)} --> ${getMermaidForType(jsonNode.base, `${nodeName}-b`)};
           ${getMermaidForType(jsonNode, nodeName)} --> ${getMermaidForType(jsonNode.exponent, `${nodeName}-e`)};
           `;

        if (jsonNode.base.type !== MathNodeType.Constant) {
            node = `${node}
               ${buildMermaidJs(jsonNode.base, `${nodeName}-b`)}   
            `;
        }

        if (jsonNode.exponent.type !== MathNodeType.Constant) {
            node = `${node}
               ${buildMermaidJs(jsonNode.exponent, `${nodeName}-e`)}   
            `;
        }

        return node;
    }

    if([MathNodeType.Parenthesis, MathNodeType.Negative].includes(jsonNode.type)) {
        let node = `
           ${getMermaidForType(jsonNode, nodeName)} --> ${getMermaidForType(jsonNode.content, `${nodeName}-c`)};
           `;

        if (jsonNode.content.type !== MathNodeType.Constant) {
            node = `${node}
               ${buildMermaidJs(jsonNode.content, `${nodeName}-c`)}   
            `;
        }

        return node;
    }
};

export const mathNodeToMermaid = (mathNode: MathNode) => {
    return `
            graph TD;
            ${buildMermaidJs(mathNode.toJson(), "node")}
           `;


};


/**
 * The label of a v2 monomial without its exponent, eg: "x", "-x", "3x".
 */
const monomialLabel = (jsonNode: any) => {
    const isCoefficientShown = jsonNode.isCoefficientWritten || Math.abs(jsonNode.coefficient) !== 1;
    const sign = jsonNode.coefficient < 0 ? "-" : "";
    return `${isCoefficientShown ? jsonNode.coefficient : sign}${jsonNode.unknown}`;
};

/**
 * Build the mermaid statements of a v2 node: a sum and a product have one child per term or factor,
 * the sign or the operator is written on the edge.
 */
const buildMermaidJsV2 = (jsonNode: any, id: string): string => {
    const child = (childNode: any, suffix: string, edge?: string) => {
        const childId = `${id}_${suffix}`;
        const arrow = edge ? `-->|"${edge}"|` : "-->";
        return `${id} ${arrow} ${childId};\n${buildMermaidJsV2(childNode, childId)}`;
    };

    switch (jsonNode.type) {
        case "Number":
            return `${id}["${jsonNode.value}"];`;
        case "Monomial":
            return jsonNode.exponent === null
                ? `${id}["${monomialLabel(jsonNode)}"];`
                : `${id}["${monomialLabel(jsonNode)} ^"];\n${child(jsonNode.exponent, "e", "exponent")}`;
        case "Fraction":
            return [
                `${id}["Fraction"];`,
                child(jsonNode.numerator, "n", "numerator"),
                child(jsonNode.denominator, "d", "denominator")
            ].join("\n");
        case "Power":
            return [
                `${id}["Power"];`,
                child(jsonNode.base, "b", "base"),
                child(jsonNode.exponent, "e", "exponent")
            ].join("\n");
        case "Negative":
        case "Parenthesis":
            return `${id}["${jsonNode.type}"];\n${child(jsonNode.content, "c")}`;
        case "Product":
            return [
                `${id}["Product"];`,
                ...jsonNode.factors.map((factor: any, index: number) => {
                    return child(factor.node, `${index}`, factor.operator === "*" ? "×" : "÷");
                })
            ].join("\n");
        case "Sum":
            return [
                `${id}["Sum"];`,
                ...jsonNode.terms.map((term: any, index: number) => {
                    return child(term.node, `${index}`, term.sign === "+" ? "+" : "−");
                })
            ].join("\n");
        default:
            return `${id}["?"];`;
    }
};

export const expressionV2ToMermaid = (expression: { toJson: () => object }) => {
    return `
            graph TD;
            ${buildMermaidJsV2(expression.toJson(), "n")}
           `;
};
