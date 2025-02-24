const path = require('path');

// Export a function. Accept the base config as the only param.
module.exports = {
  // opt in webpack5 (https://gist.github.com/shilman/8856ea1786dcd247139b47b270912324?ref=storybook-blog#upgrade)
  core: {
    builder: 'webpack5',
  },
  staticDirs: [{ from: 'public', to: './' }],
  stories: ['../src/Components/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)'],

  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-essentials',
    'storybook-custom-theme-switcher',
    // ...(process.env.NODE_ENV === 'development'
      // ? [
          // 'storybook-custom-theme-switcher',
          // '@storybook/addon-links',
          // '@storybook/addon-viewport',
          // '@whitespace/storybook-addon-html',
          // '@storybook/addon-storysource',
          // 'storybook-dark-mode',
          // 'storybook-addon-themes',
          // '@storybook/addon-queryparams',
          // 'storybook-addon-designs',
        // ]
      // : []),
    {
      name: '@storybook/addon-postcss',
      options: {
        postcssLoaderOptions: {
          implementation: require('postcss'),
        },
      },
    },
  ],

  webpackFinal: async (config, { configType }) => {
    // `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'
    // You can change the configuration based on that.
    // 'PRODUCTION' is used when building the static version of storybook.

    config.optimization = {
      minimize: false,
      minimizer: [],
    };
    // Make whatever fine-grained changes you need
    config.module.rules.push({
      test: /\.scss$/,
      use: ['style-loader', 'css-loader', 'sass-loader'],
      include: path.resolve(__dirname, '../'),
    });

    // Return the altered config
    return config;
  },
  /**
   * Prevents error see:
   *
    https://github.com/storybookjs/storybook/issues/21642
   *
    https://github.com/hipstersmoothie/react-docgen-typescript-plugin/issues/78
   */
  typescript: {
    reactDocgen: 'none',
  },
};
