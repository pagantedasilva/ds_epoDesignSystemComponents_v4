import { configure, addDecorator } from '@storybook/html';
// import { withInfo } from '@storybook/addon-info';
import { configureViewport, INITIAL_VIEWPORTS } from '@storybook/addon-viewport';
import { withKnobs } from '@storybook/addon-knobs';

//import '@webcomponents/webcomponentsjs/custom-elements-es5-adapter';
import '../src/index.ts';

// import '!style-loader!css-loader!resolve-url-loader!sass-loader?sourceMap!../src/styles/main.scss';
// import '!style-loader!css-loader!resolve-url-loader!sass-loader?sourceMap!../src/styles/global.scss';

// addDecorator(withInfo);

// automatically import all files ending in *.stories.tsx
// const req = require.context('./stories', true, /\.stories\.js$/);

// function loadStories() {
// 	req.keys().forEach(filename => req(filename));
// }

configureViewport({
	viewports: {
		...INITIAL_VIEWPORTS,
	},
});

addDecorator(withKnobs);

// configure(loadStories, module);
configure(require.context('./stories', true, /\.stories\.js$/), module);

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
