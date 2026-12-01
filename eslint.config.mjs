import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores([
    "playwright-report/",
    "test-results/",
    "blob-report/",
    "playwright/.auth/",
    ".playwright-cli/",
    ".playwright-mcp/",
    "notes/",
    "ts/",
  ]),
  {
    files: ["**/*.js", "**/*.mjs"],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
  },
  {
    files: ["**/*.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ["app/src/js/**/*.js"],
    rules: {
      // The HTML pages call these functions through inline event handlers.
      "no-unused-vars": "off",
    },
  },
  {
    files: ["fixtures/stateful.ts"],
    rules: {
      // Playwright uses these empty slots for worker-only fixtures.
      "@typescript-eslint/no-empty-object-type": "off",
      "no-empty-pattern": "off",
    },
  },
]);
