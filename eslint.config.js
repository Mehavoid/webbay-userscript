'use strict';

const { defineConfig, globalIgnores } = require('eslint/config');
const config = require('eslint-config-metarhia');
const globals = require('globals');

module.exports = defineConfig([
  ...config,
  globalIgnores(['**/dist']),
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        API_URL: 'readonly',
      },
    },
    rules: {
      'prefer-template': 'off',
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
]);
