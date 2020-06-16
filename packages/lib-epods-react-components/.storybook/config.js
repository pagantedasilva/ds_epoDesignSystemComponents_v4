import { configure, addDecorator } from '@storybook/react';
import { withInfo } from '@storybook/addon-info';
import { configureViewport, INITIAL_VIEWPORTS } from '@storybook/addon-viewport';
import { withKnobs } from '@storybook/addon-knobs';

// import { addons } from '@storybook/addons';
//import { INITIAL_VIEWPORTS, MINIMAL_VIEWPORTS } from '@storybook/addon-viewport';
import { withA11y } from '@storybook/addon-a11y';
import { addParameters } from '@storybook/react';
import { DocsPage, DocsContainer } from '@storybook/addon-docs/blocks';
import { host } from 'storybook-host';

// import '!style-loader!css-loader!resolve-url-loader!sass-loader?sourceMap!../src/styles/main.scss';
// import '!style-loader!css-loader!resolve-url-loader!sass-loader?sourceMap!../src/styles/global.scss';

addDecorator(withInfo);
// addon-info
addParameters({
	info: {
		header: false, // Toggles display of header with component name and description
		inline: false, // Displays info inline vs click button to view
		source: true, // Displays the source of story Component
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
const req = require.context('./stories', true, /\.stories\.(js|tsx)$/);
function loadStories() {
	req.keys().forEach(filename => req(filename));
}

const customViewports = {
	LG: {
		name: 'LG',
		styles: {
			width: '1279px',
			height: '100%',
		},
		type: 'desktop',
	},
	XL2: {
		name: 'XL2',
		styles: {
			width: '1920px',
			height: '100%',
		},
		type: 'desktop',
	},
	XXL: {
		name: 'XXL',
		styles: {
			width: '2560px',
			height: '100%',
		},
		type: 'desktop',
	},
};

addParameters({
	// configureViewport({	// 5.3.0+
	viewport: {
		viewports: {
			...customViewports,
			//...INITIAL_VIEWPORTS,
		},
		// defaultViewport: 'XL2',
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
		width: 800,
		padding: '16px',
		display: 'flex',
		align: 'left top',
		height: '400px',
	}),
);

configure(loadStories, module);

// i18n
//   .use(Backend)
//   .use(initReactI18next)
//   .init({
//     load: 'lenguageOnly',
//     fallbackLng: 'en',
//     lng: 'en',
//     fallbackNS: 'common', // fallback, can be a string or an array of namespaces
//     defaultNS: 'common',
//     ns: ['common'],
//     interpolation: {
//       escapeValue: false,
//     },
//     backend: {
//       loadPath: 'packages/app-fast-lane-cc/public/i18n/{{lng}}/{{ns}}.json',
//     },
//   });

// addDecorator(
//   withI18next({
//     i18n,
//     languages: {
//       en: 'English',
//       es: 'Spanish'
//     },
//   })
// );

// addDecorator((story, context) => (
//     <Suspense fallback="Loading...">{story(context)}</Suspense>
//   ));
