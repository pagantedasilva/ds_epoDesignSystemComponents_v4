import { configure, addDecorator } from '@storybook/react';
import { withInfo } from '@storybook/addon-info';
import { withKnobs } from '@storybook/addon-knobs';
import { withA11y } from '@storybook/addon-a11y';
import { addParameters } from '@storybook/react';
import { DocsPage, DocsContainer } from '@storybook/addon-docs/blocks';
import { host } from 'storybook-host';
import '@epo/css-framework-alpha/package.json';

addDecorator(withInfo);
// addon-info
addParameters({
	info: {
		disable: true,
		header: false, // Toggles display of header with component name and description
		inline: false, // Displays info inline vs click button to view
		source: false, // Displays the source of story Component
		propTables: [
			/* Components used in story */
		], // displays Prop Tables with this components
		propTablesExclude: [], // Exclude Components from being shown in Prop Tables section. Accepts an array of component classes or functions.
		styles: {}, // Overrides styles of addon. The object should follow this shape: https://github.com/storybooks/storybook/blob/master/addons/info/src/components/Story.js#L19. This prop can also accept a function which has the default stylesheet passed as an argument.
		components: {}, // Overrides components used to display markdown
		maxPropsIntoLine: 1, // Max props to display per line in source code
		maxPropObjectKeys: 10, // Displays the first 10 characters of the prop name
		maxPropArrayLength: 10, // Displays the first 10 items in the default prop array
		maxPropStringLength: 100, // Displays the first 100 characters in the default prop string,
		// TableComponent: props => {}, // Override the component used to render the props table
	},
});

// automatically import all files ending in *.stories.tsx
// const req = require.context('./stories', true, /\.stories\.(js|tsx)$/);
const req = require.context('../src/components/side-bar/', true, /\.stories\.(js|tsx)$/);
function loadStories() {
	req.keys().forEach(filename => req(filename));
}

const customViewports = {
	XS: {
		name: 'Smartphone',
		styles: {
			width: '375px',
			height: '100%',
		},
		type: 'smartphone',
	},
	SM: {
		name: 'Smartphone plus',
		styles: {
			width: '414px',
			height: '100%',
		},
		type: 'smartphone',
	},
	MD: {
		name: 'Tablet portrait',
		styles: {
			width: '768px',
			height: '100%',
		},
		type: 'tablet',
	},
	LG: {
		name: 'Tablet landscape',
		styles: {
			width: '960px',
			height: '100%',
		},
		type: 'tablet',
	},
	XL: {
		name: 'EPO Laptop small',
		styles: {
			width: '1280px',
			height: '100%',
		},
		type: 'laptop',
	},
	XL2: {
		name: 'EPO Laptop',
		styles: {
			width: '1600px',
			height: '100%',
		},
		type: 'laptop',
	},
	XXL: {
		name: 'EPO Desktop 2017',
		styles: {
			width: '1921px',
			height: '100%',
		},
		type: 'desktop',
	},
	XXXL: {
		name: '4K Ultrawide',
		styles: {
			width: '3840px',
			height: '100%',
		},
		type: 'desktop',
	},
	XXXL2: {
		name: '5K Super Ultrawide',
		styles: {
			width: '5120px',
			height: '100%',
		},
		type: 'desktop',
	},
};

addParameters({
	viewport: {
		viewports: {
			...customViewports,
		},
	},
});

addDecorator(withKnobs);
addDecorator(withA11y);

addParameters({
	docs: {
		inlineStories: false,
		container: DocsContainer,
		page: DocsPage,
	},
});

addDecorator(
	host({
		width: 'calc(100% - 33px)',
		height: 'calc(100% - 33px)',
		padding: '16px',
		display: 'flex',
		align: 'left top',
		/* height: '400px', */
	}),
);

configure(loadStories, module);
