import { addons } from '@storybook/addons';
import epoTheme from './epoTheme';
//import '@epo/css-framework/lib/index.min.css';
//import '@epo/css-framework-fonts/lib/index.min.css';
import '@epo/css-framework-modules-testing/lib/reset.min.css';
import '@epo/css-framework-modules-testing/lib/root.min.css';
import '@epo/css-framework-modules-testing/lib/base.min.css';
import '@epo/css-framework-modules-testing/lib/fontfaces.min.css';
import '@epo/css-framework-modules-testing/lib/typography.min.css';
import '@epo/css-framework-modules-testing/lib/layout.min.css';
import './manager-head.css';

addons.setConfig({
	isFullscreen: false,
	showNav: true,
	showPanel: true,
	panelPosition: 'right',
	sidebarAnimations: false,
	enableShortcuts: true,
	isToolshown: true,
	selectedPanel: undefined,
	initialActive: 'sidebar',
	showRoots: true,
	// theme: themes.dark,
	theme: epoTheme,
});
