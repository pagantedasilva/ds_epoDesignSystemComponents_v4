import postcss from 'rollup-plugin-postcss';
import pkg from '../package.json';

function createCSS(path, item) {
  return {
    input: 'src/Themes/CssFramework/' + path,
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: 'css-releases/' + pkg.version + '/' + item + '.min.css',
        minimize: true,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: 'css-releases/' + pkg.version + '/' + item + '.js',
        format: 'umd',
      },
    ],
  };
}

export default [
  { ...createCSS('reset/index.js', 'reset') },
  { ...createCSS('reboot/index.js', 'reboot') },
  { ...createCSS('typography/index.js', 'typography') },
  { ...createCSS('color-palette/index.js', 'color-palette') },
  { ...createCSS('sizing/index.js', 'sizing') },
  { ...createCSS('typography/index.js', 'typography') },
  { ...createCSS('theme-light/index.js', 'theme-light') },
  { ...createCSS('theme-light-mfe/index.js', 'theme-light-mfe') },
  { ...createCSS('theme-dark/index.js', 'theme-dark') },
  { ...createCSS('components/index.js', 'components') },
  { ...createCSS('grid/index.js', 'grid') },
  { ...createCSS('iconography/index.js', 'iconography') },
  { ...createCSS('fontface-neutral/index.js', 'fontface-neutral') },
  { ...createCSS('fontface-corporate/index.js', 'fontface-corporate') },
  { ...createCSS('fontface-epoicons/index.js', 'fontface-epoicons') },
  { ...createCSS('utilities/index.js', 'utilities') },
  { ...createCSS('components/sass/components/common/index.js', 'common') },
  { ...createCSS('components/sass/components/primereact/index.js', 'primereact') },
  //{...createCSS('iconography/sass/essentials.scss', 'icons-essentials')},
  { ...createCSS('iconography/index.js', 'iconography') },
  { ...createCSS('base-host.scss', 'base-host') },
  { ...createCSS('base-guest.scss', 'base-guest') },
  { ...createCSS('drupal-doc/index.js', 'drupal-doc') },
];
