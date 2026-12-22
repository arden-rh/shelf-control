import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import svelteParser from 'svelte-eslint-parser';
import globals from 'globals';

export default [
	{
		ignores: [
			'**/.DS_Store',
			'**/.env*',
			'!**/.env.example',
			'**/*.log',
			'**/build/**',
			'**/dist/**',
			'**/dist-ssr/**',
			'**/.netlify/**',
			'**/node_modules/**',
			'**/package/**',
			'**/package-lock.json',
			'**/pnpm-lock.yaml',
			'**/.svelte-kit/**',
			'**/yarn.lock'
		]
	},
	js.configs.recommended,
	...tsPlugin.configs['flat/recommended'],
	...svelte.configs['flat/recommended'],
	{
		languageOptions: {
			ecmaVersion: 2020,
			globals: {
				...globals.browser,
				...globals.es2017,
				...globals.node
			},
			sourceType: 'module'
		}
	},
	{
		files: ['**/*.svelte'],
		languageOptions: {
			parser: svelteParser,
			parserOptions: {
				extraFileExtensions: ['.svelte'],
				parser: tsParser
			}
		}
	},
	prettier
];
