import postcss from 'rollup-plugin-postcss';
import pkg from '../package.json';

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
  { ...createCSS('color-palette/index.js', 'color-palette') },
  { ...createCSS('sizing/index.js', 'sizing') },
  { ...createCSS('typography/index.js', 'typography') },
  { ...createCSS('theme-light/index.js', 'theme-light') },
  { ...createCSS('theme-dark/index.js', 'theme-dark') },
  { ...createCSS('components/index.js', 'components') },
  { ...createCSS('components/index.js', 'components') },
];
