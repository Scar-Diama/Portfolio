import js from '@eslint/js';
import html from '@html-eslint/eslint-plugin';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  {
    ...js.configs.recommended,
    files: ['**/*.js'],
    rules: {
      ...js.configs.recommended.rules,
      'no-console': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
    },
  },
  {
    files: ['src/**/*.js'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['scripts/**/*.js', '*.js'],
    languageOptions: { globals: globals.node },
    rules: { 'no-console': ['error', { allow: ['log', 'error'] }] },
  },
  {
    ...html.configs['flat/recommended'],
    files: ['*.html'],
    languageOptions: {
      ...html.configs['flat/recommended'].languageOptions,
    },
    rules: {
      ...html.configs['flat/recommended'].rules,
      // Prettier is responsible for formatting.
      '@html-eslint/attrs-newline': 'off',
      '@html-eslint/element-newline': 'off',
      '@html-eslint/indent': 'off',
      '@html-eslint/no-extra-spacing-tags': 'off',
      '@html-eslint/require-closing-tags': ['error', { selfClosing: 'always' }],
      '@html-eslint/no-inline-styles': 'error',
      '@html-eslint/no-empty-headings': 'error',
      '@html-eslint/require-button-type': 'error',
    },
  },
  {
    files: ['src/partials/**/*.html'],
    plugins: { '@html-eslint': html },
    languageOptions: html.configs['flat/recommended'].languageOptions,
    rules: {
      '@html-eslint/no-duplicate-id': 'error',
      '@html-eslint/no-duplicate-attrs': 'error',
      '@html-eslint/require-img-alt': 'error',
      '@html-eslint/quotes': 'error',
    },
  },
  prettier,
];
