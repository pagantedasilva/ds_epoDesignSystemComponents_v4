/**
 * @license Copyright (c) 2014-2023, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

'use strict';

/* eslint-env node */

const path = require('path');
const webpack = require('webpack');
const { bundler, styles } = require('@ckeditor/ckeditor5-dev-utils');
const { CKEditorTranslationsPlugin } = require('@ckeditor/ckeditor5-dev-translations');
const TerserWebpackPlugin = require('terser-webpack-plugin');

module.exports = {
  devtool: 'source-map',
  performance: { hints: false },

  entry: path.resolve(__dirname, 'src', 'ckeditor.js'),

  output: {
    // The name under which the editor will be exported.
    library: 'CKSource',

    path: path.resolve(__dirname, 'dist'),
    filename: 'index.js',
    libraryTarget: 'umd',
    libraryExport: 'default',
  },

  optimization: {
    minimizer: [
      new TerserWebpackPlugin({
        sourceMap: true,
        terserOptions: {
          output: {
            // Preserve CKEditor 5 license comments.
            comments: /^!/,
          },
        },
        extractComments: false,
      }),
    ],
  },

  plugins: [
    new CKEditorTranslationsPlugin({
      // UI language. Language codes follow the https://en.wikipedia.org/wiki/ISO_639-1 format.
      // When changing the built-in language, remember to also change it in the editor's configuration (src/ckeditor.js).
      language: 'en-gb',
      additionalLanguages: 'all',
    }),
    new webpack.BannerPlugin({
      banner: bundler.getLicenseBanner(),
      raw: true,
    }),
    // Replace iconography
    // Find list in repository (https://github.com/ckeditor/ckeditor5/blob/781afe32dbd80ca4b42aa60b6ea38c3c82e0702e/docs/framework/architecture/ui-components.md)
    /* eslint-disable prettier/prettier */
    new webpack.NormalModuleReplacementPlugin(
      /align-center\.svg/,
      path.resolve(__dirname, './src/assets/icons/align-center.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /align-center\.svg/,
      path.resolve(__dirname, './src/assets/icons/align_center.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /align-justify\.svg/,
      path.resolve(__dirname, './src/assets/icons/align-justify.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /align-left\.svg/,
      path.resolve(__dirname, './src/assets/icons/align-left.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /align-right\.svg/,
      path.resolve(__dirname, './src/assets/icons/align-right.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /align-right\.svg/,
      path.resolve(__dirname, './src/assets/icons/align_right.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(/bold\.svg/, path.resolve(__dirname, './src/assets/icons/bold.svg')),
    new webpack.NormalModuleReplacementPlugin(
      /bulletedlist\.svg/,
      path.resolve(__dirname, './src/assets/icons/bullet_list.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(/code\.svg/, path.resolve(__dirname, './src/assets/icons/code.svg')),
    new webpack.NormalModuleReplacementPlugin(
      /codeblock\.svg/,
      path.resolve(__dirname, './src/assets/icons/code_block.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /find-replace\.svg/,
      path.resolve(__dirname, './src/assets/icons/find_and_replace.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /font-background\.svg/,
      path.resolve(__dirname, './src/assets/icons/font_background_color.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /font-color\.svg/,
      path.resolve(__dirname, './src/assets/icons/font_color.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /font-family\.svg/,
      path.resolve(__dirname, './src/assets/icons/font_family.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /font-size\.svg/,
      path.resolve(__dirname, './src/assets/icons/font_size.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /horizontalline\.svg/,
      path.resolve(__dirname, './src/assets/icons/horizontal_line.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /image\.svg/,
      path.resolve(__dirname, './src/assets/icons/insert_image.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(/indent\.svg/, path.resolve(__dirname, './src/assets/icons/indent.svg')),
    new webpack.NormalModuleReplacementPlugin(/italic\.svg/, path.resolve(__dirname, './src/assets/icons/italic.svg')),
    new webpack.NormalModuleReplacementPlugin(/link\.svg/, path.resolve(__dirname, './src/assets/icons/link.svg')),
    new webpack.NormalModuleReplacementPlugin(/marker\.svg/, path.resolve(__dirname, './src/assets/icons/marker.svg')),
    new webpack.NormalModuleReplacementPlugin(
      /media\.svg/,
      path.resolve(__dirname, './src/assets/icons/insert_media.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /numberedlist\.svg/,
      path.resolve(__dirname, './src/assets/icons/numbered_list.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /outdent\.svg/,
      path.resolve(__dirname, './src/assets/icons/outdent.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /pagebreak\.svg/,
      path.resolve(__dirname, './src/assets/icons/page_break.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /quote\.svg/,
      path.resolve(__dirname, './src/assets/icons/block_quote.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(/redo\.svg/, path.resolve(__dirname, './src/assets/icons/redo.svg')),
    new webpack.NormalModuleReplacementPlugin(
      /remove-format\.svg/,
      path.resolve(__dirname, './src/assets/icons/remove_format.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /source-editing\.svg/,
      path.resolve(__dirname, './src/assets/icons/source.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /specialcharacters\.svg/,
      path.resolve(__dirname, './src/assets/icons/special_characters.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /strikethrough\.svg/,
      path.resolve(__dirname, './src/assets/icons/strikethrough.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /subscript\.svg/,
      path.resolve(__dirname, './src/assets/icons/subscript.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /superscript\.svg/,
      path.resolve(__dirname, './src/assets/icons/superscript.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /table\.svg/,
      path.resolve(__dirname, './src/assets/icons/insert_table.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /todolist\.svg/,
      path.resolve(__dirname, './src/assets/icons/to-do_list.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(
      /underline\.svg/,
      path.resolve(__dirname, './src/assets/icons/underline.svg')
    ),
    new webpack.NormalModuleReplacementPlugin(/undo\.svg/, path.resolve(__dirname, './src/assets/icons/undo.svg')),
    new webpack.NormalModuleReplacementPlugin(
      /three-vertical-dots\.svg/,
      path.resolve(__dirname, './src/assets/icons/ellipsis.svg')
    ),
    /* eslint-enable prettier/prettier */
  ],

  module: {
    rules: [
      {
        test: /\.svg$/,
        use: ['raw-loader'],
      },
      {
        test: /\.css$/,
        use: [
          {
            loader: 'style-loader',
            options: {
              injectType: 'singletonStyleTag',
              attributes: {
                'data-cke': true,
              },
            },
          },
          {
            loader: 'css-loader',
          },
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: styles.getPostCssConfig({
                themeImporter: {
                  themePath: require.resolve('@ckeditor/ckeditor5-theme-lark'),
                },
                minify: true,
              }),
            },
          },
        ],
      },
    ],
  },
};
