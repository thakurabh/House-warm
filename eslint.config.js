import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  { ignores: ["dist"] },
  js.configs.recommended,
  reactHooks.configs.flat["recommended-latest"] ??
    reactHooks.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    rules: {
      // JSX component tags count as usage but core ESLint can't see that.
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z]" }],
    },
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ["vite.config.js"],
    languageOptions: { globals: globals.node },
  },
];
