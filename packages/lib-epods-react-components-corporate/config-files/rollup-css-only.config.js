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
	{ ...createCSS('reset/index.js', 'reset', true) },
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
	{ ...createCSS('base-host.scss', 'base-host') },
	{ ...createCSS('base-guest.scss', 'base-guest') },
	{ ...createCSS('drupal-doc/index.js', 'drupal-doc') },
];
