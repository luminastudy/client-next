import type { StorybookConfig } from '@storybook/nextjs'

/**
 * Storybook configuration for Next.js
 *
 * KNOWN ISSUE: Storybook 8.x has webpack compatibility issues with Next.js 15.x
 * The build will fail due to webpack cache shutdown errors.
 * Waiting for Storybook 9.x for resolution.
 *
 * For now, stories can still be developed but the Storybook build is blocked.
 * @see https://github.com/storybookjs/storybook/issues/28178
 */
const config: StorybookConfig = {
  stories: [
    '../components/**/*.mdx',
    '../components/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/nextjs',
    options: {},
  },
  staticDirs: ['../public'],
  docs: {
    autodocs: 'tag',
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
}

export default config
