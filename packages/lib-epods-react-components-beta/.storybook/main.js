const path = require('path')

// Export a function. Accept the base config as the only param.
module.exports = {
    stories: [
      '../src/Components/Button/**/*.stories.@(tsx|mdx)',
      '../src/Components/Checkbox/**/*.stories.@(tsx|mdx)',
      '../src/Components/Datepicker/**/*.stories.@(tsx|mdx)',
      '../src/Components/Dropdown/**/*.stories.@(tsx|mdx)',
      '../src/Components/Input/**/*.stories.@(tsx|mdx)',
      '../src/Components/Link/**/*.stories.@(tsx|mdx)',
      '../src/Components/Radio-group/**/*.stories.@(tsx|mdx)',
      '../src/Components/Tabs-motion/**/*.stories.@(tsx|mdx)',
      '../src/Components/Textarea/**/*.stories.@(tsx|mdx)',
    ],
    addons: [
      '@storybook/addon-links',
      '@storybook/addon-viewport',
      '@storybook/addon-a11y',
      '@storybook/addon-essentials',
      '@whitespace/storybook-addon-html', 
    ],
    webpackFinal: async (config, { configType }) => {
      // `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'
      // You can change the configuration based on that.
      // 'PRODUCTION' is used when building the static version of storybook.
  
      // Make whatever fine-grained changes you need
      config.module.rules.push({
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
        include: path.resolve(__dirname, '../'),
      });
  
      // Return the altered config
      return config;
    },
  };