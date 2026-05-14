import commonjs from '@rollup/plugin-commonjs';
import postcss from 'rollup-plugin-postcss';
import typescript from '@rollup/plugin-typescript';
import sass from 'rollup-plugin-sass';
import del from 'rollup-plugin-delete';
import { barrel } from './rollup.barrel.mjs';
import { isExternal } from '../../../config/rollup.externals.mjs';

import json from '@rollup/plugin-json';
import pkg from '../package.json' with { type: 'json' };
import image from '@rollup/plugin-image';

const distFolder = 'lib';

function createCSS(path, item, cls = false) {
  const clearPlugin = cls
    ? del({
        targets: [distFolder],
        hook: 'buildStart',
        runOnce: true,
      })
    : null;
  return {
    input: 'src/Themes/CssFramework/' + path,
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: item + '.min.css',
        minimize: true,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + '/CSS/' + item + '.js',
        format: 'umd',
      },
    ],
    ...(clearPlugin ? [clearPlugin] : []),
  };
}

export default [
  //*
  {
    input: [...barrel.input],
    //input: 'src/index.tsx', // un-comented for UMD
    treeshake: false, // recommended approach for lib builds with preserveModules: true, since tree-shaking should happen at the consumer's bundler level
    output: [
      {
        dir: distFolder,
        format: 'cjs',
        sourcemap: true,
        preserveModules: true,
        preserveModulesRoot: 'src',
        esModule: true, // consumers that use Babel/webpack interop and check module.__esModule to decide whether to use .default may behave differently
        interop: 'compat',
      },
    ],
    external: isExternal,
    plugins: [
      postcss({
        extract: false,
        modules: true,
        use: ['sass'],
      }),
      image(),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.json',
        outDir: 'lib',
        declaration: true,
        declarationDir: 'lib',
        rootDir: 'src',
      }),
      sass({
        insert: true,
      }),
      del({
        targets: [distFolder],
        hook: 'buildStart',
        runOnce: true,
      }),
      del({
        targets: ['lib/Pages'],
        hook: 'writeBundle',
      }),
      json(),
    ],
  },
  { ...createCSS('reset/index.js', 'reset') },
  { ...createCSS('reboot/index.js', 'reboot') },
  { ...createCSS('typography/index.js', 'typography') },
  { ...createCSS('color-palette/index.js', 'color-palette') },
  { ...createCSS('sizing/index.js', 'sizing') },
  { ...createCSS('theme-light/index.js', 'theme-light') },
  { ...createCSS('theme-light-mfe/index.js', 'theme-light-mfe') },
  { ...createCSS('theme-dark/index.js', 'theme-dark') },
  { ...createCSS('components/index.js', 'components') },
  { ...createCSS('grid/index.js', 'grid') },
  { ...createCSS('fontface-neutral/index.js', 'fontface-neutral') },
  { ...createCSS('fontface-neutral/index_b64.js', 'fontface-neutral-b64') },
  { ...createCSS('fontface-corporate/index.js', 'fontface-corporate') },
  { ...createCSS('fontface-epoicons/index.js', 'fontface-epoicons') },
  { ...createCSS('fontface-epoicons/sass/mainfull.scss', 'fontface-epoicons-full') },
  { ...createCSS('fontface-epoicons/sass/mainv3_ttf.scss', 'fontface-epoicons-v3-ttf') },
  { ...createCSS('fontface-epoicons/sass/mainv3_woff2.scss', 'fontface-epoicons-v3-woff2') },
  { ...createCSS('components/sass/components/common/index.js', 'components-baseui') },
  { ...createCSS('components/sass/components/primereact/index.js', 'components-primereact') },
  { ...createCSS('iconography/sass/mainfull.scss', 'iconography-full') },
  { ...createCSS('iconography/index.js', 'iconography') },
  { ...createCSS('iconography/sass/mainv3.scss', 'iconography-v3') },
  { ...createCSS('utilities/index.js', 'utilities') },
  { ...createCSS('utilities/sass/container.scss', 'container') },
  { ...createCSS('utilities/sass/vendors/utilities_responsive.scss', 'utilities-responsive') },
  { ...createCSS('utilities/sass/vendors/modules/text.scss', 'util-text') },
  { ...createCSS('utilities/sass/vendors/modules/spacing.scss', 'util-spacing') },
  { ...createCSS('utilities/sass/vendors/modules/sizing.scss', 'util-sizing') },
  { ...createCSS('utilities/sass/vendors/modules/display.scss', 'util-display') },
  { ...createCSS('utilities/sass/vendors/modules/position.scss', 'util-position') },
  { ...createCSS('utilities/sass/vendors/modules/align.scss', 'util-align') },
  { ...createCSS('utilities/sass/vendors/modules/border.scss', 'util-border') },
  { ...createCSS('utilities/sass/vendors/modules/background.scss', 'util-background') },
  { ...createCSS('utilities/sass/vendors/modules/shadow.scss', 'util-shadow') },
  { ...createCSS('utilities/sass/vendors/modules/margin.scss', 'util-margin') },
  { ...createCSS('utilities/sass/vendors/modules/padding.scss', 'util-padding') },
  { ...createCSS('utilities/sass/vendors/modules/flex.scss', 'util-flex') },
  { ...createCSS('utilities/sass/vendors/modules/overflow.scss', 'util-overflow') },
  { ...createCSS('utilities/sass/vendors/modules/others.scss', 'util-other') },
  { ...createCSS('utilities/sass/vendors/modules/grid.scss', 'util-grid') },
  { ...createCSS('utilities/sass/vendors/modules/print.scss', 'util-print') },
  { ...createCSS('utilities/sass/vendors/modules/a11y.scss', 'util-a11y') },
  { ...createCSS('utilities/sass/vendors/modules/interaction.scss', 'util-interaction') },
  { ...createCSS('utilities/sass/vendors/modules/zindex.scss', 'util-zindex') },
  { ...createCSS('base-host.scss', 'base-host') },
  { ...createCSS('base-host-no-icon.scss', 'base-host-no-icon') },
  { ...createCSS('base-guest.scss', 'base-guest') },
  { ...createCSS('base-guest-no-icon.scss', 'base-guest-no-icon') },
  { ...createCSS('drupal-doc/index.js', 'drupal-doc') },
];
