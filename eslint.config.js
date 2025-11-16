import { fileURLToPath } from "node:url";

import { includeIgnoreFile } from "@eslint/compat";
import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import globals from "globals";
import ts from "typescript-eslint";

const gitignorePath = fileURLToPath(new URL("./.gitignore", import.meta.url));

export default ts.config(
    includeIgnoreFile(gitignorePath),
    js.configs.recommended,
    ...ts.configs.recommended,
    prettier,
    {
        languageOptions: {
            globals: { ...globals.browser, ...globals.node },
        },
        rules: { "no-undef": "off" },
    },
    // All files
    {
        rules: {
            "no-empty": "warn",
            "no-empty-pattern": "warn",
            "no-unused-private-class-members": "warn",
            "prefer-const": "warn",
            "@typescript-eslint/no-empty-object-type": "warn",
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                {
                    // Merely warn on unused `$$Props`/`$$Events`/`$$Slots`:
                    varsIgnorePattern: "^_|^\\$\\$(Props|Events|Slots)$",
                    argsIgnorePattern: "^_",
                },
            ],
        },
    },
    // Test files
    {
        files: ["**/tests/**/*.ts", "**/tests/**/*.js", "**//*.test.ts", "**//*.test.js"],
        rules: {
            "@typescript-eslint/no-unused-expressions": "off",
            "@typescript-eslint/no-explicit-any": "off",
        },
    },
    // Ignored files and directories:
    {
        ignores: [
            // macOS noise:
            "**/.DS_Store",
            // Node Packages:
            "**/node_modules/**",
            // Static files:
            "**/public/**",
            // Build artifacts:
            "**/dist/**",
            "**/build/**",
            // SvelteKit files:
            "**/.svelte-kit/**",
            // Environment dot filed:
            "**/.env",
            "**/.env.*",
            "!**/.env.example",
            // Package manager lock files:
            "**/pnpm-lock.yaml",
            "**/package-lock.json",
            "**/yarn.lock",
        ],
    },
);
