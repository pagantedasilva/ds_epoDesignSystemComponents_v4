const path = require('path');

// Export a function. Accept the base config as the only param.
module.exports = {
  // opt in webpack5 (https://gist.github.com/shilman/8856ea1786dcd247139b47b270912324?ref=storybook-blog#upgrade)
  core: {
    builder: 'webpack5',
  },
  staticDirs: [{ from: 'public', to: './' }],
  stories: [
    '../src/Components/Accordion/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Avatar/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Badge/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Breadcrumbs/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Button/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Card/**/*.new.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/CarouselHero/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/CarouselHeroNavigator/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Carousel/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Checkbox/**/*.@(pg|docs).stories.@(tsx|mdx)', //
    '../src/Components/Chip/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Card/**/*.new.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/CorporateHeader/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Cookies/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/DropdownButton/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Dropdown/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/EventDate/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/EventSummary/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/FileUpload/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Select/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Filter/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Footer/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/FormControl/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Grid/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/IconButton/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Input/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Link/**/*.@(pg|docs).stories.@(tsx|mdx)',
    // '../src/Components/ListItem/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/MegaMenu/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/ModalDialog/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Paginator/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Panel/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Profile/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Sorting/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Radio-group/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/TableOfContents/**/*.@(pg|docs).stories.@(tsx|mdx)',
    // '../src/Components/Radio/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/SearchField/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Snackbar/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Radio/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Skeleton/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Switch/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Textarea/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Tooltip/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Typography/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Notification/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Popover/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/CategoryLabel/**/*.@(pg|docs).stories.@(tsx|mdx)',
    '../src/Components/Tabs/**/*.@(pg|docs).stories.@(tsx|mdx)',
    // '../src/Components/**/*.@(pg|docs).stories.@(tsx|mdx)',
  ],

  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    'storybook-custom-theme-switcher',
    '@storybook/addon-storysource',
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
