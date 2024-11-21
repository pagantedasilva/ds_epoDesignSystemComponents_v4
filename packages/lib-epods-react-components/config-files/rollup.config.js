import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import commonjs from '@rollup/plugin-commonjs';
import postcss from 'rollup-plugin-postcss';
import typescript from 'rollup-plugin-typescript2';
import sass from 'rollup-plugin-sass';
import del from 'rollup-plugin-delete';
import { barrel } from './rollup.barrel.ts';
import json from '@rollup/plugin-json';
import pkg from '../package.json';
import { iconsBarrel } from './rollup.barrel.icons.ts';
import image from '@rollup/plugin-image';

var external = require('@yelo/rollup-node-external');
const clear = require('rollup-plugin-clear');
const distFolder = 'lib';

function createCSS(path, item, cls = false) {
  const _clear = cls
    ? clear({
        targets: [distFolder], // required, point out which directories should be cleared.
        watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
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
    _clear,
  };
}

export default [
  //*
  {
    input: [
      // comented for UMD
      ...barrel.input,
      ...iconsBarrel.input,
    ],
    //input: 'src/index.tsx', // un-comented for UMD
    output: [
      // {
      // 	file: 'dist/bundle.js',
      // 	format: 'umd',
      // 	name: 'MyModuleName',
      // 	inlineDynamicImports: true

      // },
      {
        dir: distFolder,
        format: 'cjs',
        name: 'Example',
        sourcemap: false,
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
      // {
      // 	dir: distFolder,
      // 	format: 'es',
      // 	name: 'Example',
      // 	sourcemap: true,
      // },
    ],
    external: external(), // comented for UMD
    preserveModules: true, // Important if we want to code split  // comented for UMD
    plugins: [
      peerDepsExternal(),
      postcss({
        extract: false,
        modules: true,
        use: ['sass'],
      }),
      image(),
      commonjs(),
      typescript({
        clean: true,
        useTsconfigDeclarationDir: true,
      }),
      sass({
        insert: true,
      }),
      del({
        targets: '../node_modules',
        hook: 'buildEnd',
      }),
      clear({
        targets: [distFolder], // required, point out which directories should be cleared.
        watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
      }),
      json(),
      // copy({
      // 	targets: [
      // 		{
      // 			src: 'css-releases/',
      // 			dest: distFolder,
      // 		},
      // 	],
      // }),
    ],
  },
  { ...createCSS('reset/index.js', 'reset') },
  /*/
	{ ...createCSS('reset/index.js', 'reset', true) },
	//*/
  { ...createCSS('reboot/index.js', 'reboot') },
  { ...createCSS('typography/index.js', 'typography') },
  { ...createCSS('color-palette/index.js', 'color-palette') },
  { ...createCSS('sizing/index.js', 'sizing') },
  { ...createCSS('theme-light/index.js', 'theme-light') },
  { ...createCSS('theme-light-mfe/index.js', 'theme-light-mfe') },
  { ...createCSS('theme-dark/index.js', 'theme-dark') },
  { ...createCSS('components/index.js', 'components') },
  { ...createCSS('grid/index.js', 'grid') },
  { ...createCSS('iconography/index.js', 'iconography') },
  { ...createCSS('fontface-neutral/index.js', 'fontface-neutral') },
  { ...createCSS('fontface-neutral/index_alt.js', 'fontface-neutral-alt') },
  { ...createCSS('fontface-neutral/index_b64.js', 'fontface-neutral-b64') },
  { ...createCSS('fontface-corporate/index.js', 'fontface-corporate') },
  { ...createCSS('fontface-epoicons/index.js', 'fontface-epoicons') },
  { ...createCSS('fontface-epoicons/sass/mainfull.scss', 'fontface-epoicons-full') },
  { ...createCSS('components/sass/components/common/index.js', 'components-baseui') },
  { ...createCSS('components/sass/components/primereact/index.js', 'components-primereact') },
  { ...createCSS('iconography/sass/mainfull.scss', 'iconography-full') },
  { ...createCSS('iconography/index.js', 'iconography') },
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
  { ...createCSS('base-host.scss', 'base-host') },
  { ...createCSS('base-guest.scss', 'base-guest') },
  { ...createCSS('drupal-doc/index.js', 'drupal-doc') },
  //...cssReleases
];
