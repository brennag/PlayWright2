// eslint.config.mjs
import js from "@eslint/js"; // Default JS rules
import globals from "globals"; // Global variable definitions
import tseslint from "typescript-eslint"; // TypeScript ESLint plugin
import { defineConfig } from "eslint/config"; // Helper for defining config

export default defineConfig([
  // 1. Ignore patterns for directories ESLint shouldn't process
  // Crucial for performance and avoiding linting build outputs or node_modules
  {
    ignores: ["node_modules/", "dist/", "build/", "*.js"], // Adjust based on your project structure
  },
  // 2. Base configuration applying recommended JS rules to all files initially
  js.configs.recommended,
  // 3. TypeScript specific configuration (overrides and adds rules for .ts/.tsx)
  // Starts with the recommended TypeScript rules from the plugin
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"], // Explicitly target TypeScript files
    languageOptions: {
      parserOptions: {
        // This is CRUCIAL for type-aware linting, which significantly
        // improves the accuracy of rules like 'no-unused-vars' for class members.
        project: true, // Tell ESLint to use your tsconfig.json file
        tsconfigRootDir: import.meta.dirname, // Point ESLint to the directory containing tsconfig.json
      },
      // Configure globals for specific environments if needed (e.g., browser APIs)
      // You might want separate blocks for browser, node, test files etc.
      // globals: {
      //   ...globals.browser, // Example for browser environments
      // },
    },
    rules: {
      // === RULES FOR UNUSED CODE ===
      // '@typescript-eslint/no-unused-vars' is the rule that finds unused symbols.
      // When 'parserOptions.project' is enabled, it becomes type-aware and
      // can accurately detect unused class properties (static or instance).
      "@typescript-eslint/no-unused-vars": [
        "warn", // Use 'warn' to report as a warning, 'error' to cause a build failure
        {
          vars: "all", // Check all variables defined
          args: "after-used", // Check arguments only after the last used one
          ignoreRestSiblings: true, // Ignore unused rest parameters (...rest)
          // Add more options if needed, e.g., to ignore variables matching a pattern
          // varsIgnorePattern: '^_', // Ignore variables starting with '_'
        },
      ],
      // Disable the base ESLint 'no-unused-vars' rule as the TypeScript one is more capable
      "no-unused-vars": "off",
      // === OTHER USEFUL TYPESCRIPT RULES (Optional but Recommended) ===
      // You can add other rules here to improve code quality further
      // "@typescript-eslint/explicit-function-return-type": "off", // Or "warn" if you want to enforce return types
      // "@typescript-eslint/no-explicit-any": "warn", // Discourage the use of 'any'
    },
  },
   // Example: Separate config for browser-specific globals
   // Adjust the 'files' pattern to match your actual browser code location
  {
       files: ["src/**/*.{ts,tsx}"], // <-- ADJUST THIS PATTERN
       languageOptions: {
           globals: globals.browser, // Add browser APIs like 'window', 'document' etc.
       }
   }
   // Example: Separate config for Node.js globals
   // {
   //     files: ["*.mjs", "*.cjs", "scripts/**/*.ts"], // Adjust patterns
   //     languageOptions: {
   //         globals: globals.node,
   //     }
   // }
]);