// @ts-check
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";
import importX from "eslint-plugin-import-x";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import jsdoc from "eslint-plugin-jsdoc";
import sortClassMembers from "eslint-plugin-sort-class-members";


export default defineConfig([
    {
        ignores: ["**/lib/**", "**/node_modules/**", "packages/documentation/**"],
    },

    // ── Library source code (expressions + generix) ──
    {
        files: ["packages/*/src/**/*.ts"],
        extends: [
            importX.flatConfigs.recommended,
            importX.flatConfigs.typescript,
        ],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                // Type information, needed by naming-convention's "types" selectors
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        settings: {
            "import-x/resolver-next": [createTypeScriptImportResolver()],
        },
        plugins: {
            "@typescript-eslint": tseslint.plugin,
            "@stylistic": stylistic,
            "sort-class-members": sortClassMembers,
        },
        rules: {
            // ── Bug-finding rules (ESLint core) ──
            "array-callback-return": "error",
            "curly": "error",
            "default-param-last": "error",
            "no-redeclare": "error",
            "no-unused-private-class-members": "error",

            // ── Formatting (@stylistic, formerly ESLint core) ──
            "@stylistic/brace-style": "error",
            "@stylistic/comma-dangle": ["error", {
                arrays: "never",
                functions: "never",
                objects: "always-multiline",
                enums: "always-multiline",
            }],
            "@stylistic/dot-location": ["error", "property"],
            "@stylistic/indent": ["error", 4],
            "@stylistic/key-spacing": ["error", { beforeColon: false, afterColon: true }],
            // Replaces function-paren-newline + object-curly-spacing (deprecated in @stylistic 6)
            "@stylistic/list-style": "error",
            "@stylistic/max-len": ["error", {
                code: 120,
                ignoreStrings: true,
                ignoreTemplateLiterals: true,
                tabWidth: 4,
            }],
            "@stylistic/no-multi-spaces": "error",
            "@stylistic/no-multiple-empty-lines": "error",
            "@stylistic/no-trailing-spaces": "error",
            "@stylistic/operator-linebreak": ["error", "before"],
            "@stylistic/quote-props": ["error", "consistent"],
            "@stylistic/semi": ["error", "always"],
            "@stylistic/semi-spacing": ["error", { before: false, after: true }],
            "@stylistic/space-before-blocks": "error",
            "@stylistic/space-before-function-paren": ["error", "never"],
            "@stylistic/space-in-parens": ["error", "never"],
            "@stylistic/space-infix-ops": ["error", { int32Hint: false }],

            // ── TypeScript ──
            "@typescript-eslint/no-unused-vars": "error",
            "@typescript-eslint/naming-convention": [
                "error",
                // typescript-eslint v5 did not check import names; keep it that way
                { selector: "import", format: null },
                { selector: "default", format: ["strictCamelCase"] },
                { selector: "function", format: ["strictCamelCase", "StrictPascalCase"] },
                { selector: ["typeLike", "enumMember"], format: ["StrictPascalCase"] },
                {
                    selector: ["variable", "parameter", "property", "accessor"],
                    types: ["boolean"],
                    format: ["PascalCase"],
                    prefix: ["is", "has", "are", "can", "should", "did", "will"],
                },
                {
                    selector: "variable",
                    types: ["boolean", "number"],
                    modifiers: ["const"],
                    format: ["UPPER_CASE"],
                },
            ],

            // ── Imports (eslint-plugin-import → eslint-plugin-import-x) ──
            // ".node" = the generix C++ addon binary, which must be required with its extension
            "import-x/extensions": ["error", "never", { node: "always" }],
            "import-x/first": "error",
            "import-x/no-duplicates": "error",
            "import-x/newline-after-import": ["error", { count: 2 }],
            "import-x/no-self-import": "error",
            "import-x/order": ["error", { groups: ["builtin", "external", "parent", "sibling", "index"] }],

            // ── Class member order ──
            "sort-class-members/sort-class-members": ["error", {
                groups: {
                    "static-arrow-function-properties": [{ static: true, propertyType: "ArrowFunctionExpression" }],
                    "static-async-methods": [{ static: true, type: "method", async: true }],
                    "static-accessor-pairs": [{ static: true, accessorPair: true }],
                    "static-getters": [{ static: true, kind: "get" }],
                    "static-setters": [{ static: true, kind: "set" }],
                    "static-conventional-private-properties": [{ static: true, type: "property", name: "/_.+/" }],
                    "static-conventional-private-methods": [{ static: true, type: "method", name: "/_.+/" }],
                    "static-async-conventional-private-methods": [{ static: true, type: "method", name: "/_.+/", async: true }],
                    "async-conventional-private-methods": [{ type: "method", name: "/_.+/", async: true }],
                },
                order: [
                    "[static-properties]",
                    "[static-arrow-function-properties]",
                    "[static-accessor-pairs]",
                    "[static-getters]",
                    "[static-setters]",
                    "[static-methods]",
                    "[static-async-methods]",
                    "[properties]",
                    "[arrow-function-properties]",
                    "constructor",
                    "[accessor-pairs]",
                    "[getters]",
                    "[setters]",
                    "[methods]",
                    "[async-methods]",
                    "[static-conventional-private-properties]",
                    "[static-conventional-private-methods]",
                    "[static-async-conventional-private-methods]",
                    "[conventional-private-properties]",
                    "[conventional-private-methods]",
                    "[async-conventional-private-methods]",
                ],
                accessorPairPositioning: "getThenSet",
            }],
        },
    },

    // ── generix only: full JSDoc on the public API (was .eslintrc.docs.json) ──
    {
        files: ["packages/generix/src/**/*.ts"],
        plugins: { jsdoc },
        rules: {
            "jsdoc/require-jsdoc": ["error", {
                require: {
                    ClassExpression: true,
                    ClassDeclaration: true,
                    FunctionDeclaration: true,
                    FunctionExpression: true,
                    MethodDefinition: true,
                },
            }],
            "jsdoc/require-param": "error",
            "jsdoc/check-indentation": "error",
            "jsdoc/check-line-alignment": "error",
            "jsdoc/check-alignment": "error",
            "jsdoc/check-param-names": "error",
            "jsdoc/check-property-names": "error",
            "jsdoc/check-syntax": "error",
            "jsdoc/check-types": "error",
            "jsdoc/tag-lines": ["error", "any", { startLines: 1 }],
            "jsdoc/no-bad-blocks": "error",
            "jsdoc/no-undefined-types": "error",
            "jsdoc/require-asterisk-prefix": "error",
            "jsdoc/require-description": ["error", { checkConstructors: false }],
            "jsdoc/require-description-complete-sentence": "error",
            "jsdoc/require-param-description": "error",
            "jsdoc/require-param-name": "error",
            "jsdoc/require-param-type": "error",
            "jsdoc/require-property": "error",
            "jsdoc/require-property-description": "error",
            "jsdoc/require-property-name": "error",
            "jsdoc/require-property-type": "error",
            "jsdoc/require-returns": "error",
            "jsdoc/require-returns-check": "error",
            "jsdoc/require-returns-description": "error",
            "jsdoc/require-returns-type": "error",
            "jsdoc/valid-types": "error",
        },
    },
]);