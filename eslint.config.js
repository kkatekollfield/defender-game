import js from "@eslint/js";
import globals from "globals";

export default [
    // 1. Игнорируем папки
    {
        ignores: ["dist/**", "node_modules/**"],
    },
    
    // 2. Основная конфигурация
    js.configs.recommended,
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
                console: "readonly",
            },
            ecmaVersion: "latest",
            sourceType: "module",
        },
        rules: {},
    },
];