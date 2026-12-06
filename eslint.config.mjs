import eslint from "@eslint/js";
import typescriptPlugin from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import vue from "eslint-plugin-vue";
import globals from "globals";
import vueParser from "vue-eslint-parser";

export default [
    {
        ignores: ["docs/**", "node_modules/**"],
    },
    eslint.configs.recommended,
    ...vue.configs["flat/essential"],
    {
        files: ["src/**/*.ts", "src/**/*.vue"],
        languageOptions: {
            globals: globals.browser,
            parser: vueParser,
            parserOptions: {
                ecmaVersion: "latest",
                parser: typescriptParser,
                sourceType: "module",
            },
        },
        plugins: {
            "@typescript-eslint": typescriptPlugin,
        },
        rules: {
            ...typescriptPlugin.configs.recommended.rules,
            "@typescript-eslint/no-require-imports": "off",
        },
    },
    {
        files: ["scripts/**/*.mjs"],
        languageOptions: {
            globals: globals.node,
        },
    },
];
