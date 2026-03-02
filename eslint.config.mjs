import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import next from "eslint-config-next";
import { defineConfig } from "eslint/config";

export default defineConfig([
	js.configs.recommended,
	next,
	{
		ignores: [
			"**/__tests__/**",
			"**/__mocks__/**",
			"**/*.test.*",
			"**/*.spec.*",
			"**/__snapshots__/**",
			"**/node_modules/**",
			"**/.next/**"
		]
	},
	{
		files: ["./src/**/*.{js,mjs,cjs,jsx,ts,tsx}"],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		plugins: {
			react,
		},
		rules: {
			// Optional custom rules
			"react/react-in-jsx-scope": "off", // Next.js doesn't need React import
		},
		settings: {
			react: {
				version: "detect",
			},
		},
	},
]);
