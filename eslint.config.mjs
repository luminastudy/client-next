import config from 'eslint-config-agent/recommended-incremental'

const eslintConfig = [
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**', '*.config.js', 'next-env.d.ts', '.storybook/**'],
  },
  ...config,
  {
    rules: {
      // Allow unused variables prefixed with underscore
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },
]

export default eslintConfig
