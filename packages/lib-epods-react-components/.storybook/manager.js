import { addons } from '@storybook/addons';
import epoTheme from './epoTheme';
import '@epo/css-framework-modules/lib/reset.min.css';
import '@epo/css-framework-modules/lib/root.min.css';
import '@epo/css-framework-modules/lib/base.min.css';
import '@epo/css-framework-modules/lib/fontfaces.min.css';
import '@epo/css-framework-modules/lib/typography.min.css';
import '@epo/css-framework-modules/lib/components.min.css';
import '@epo/css-framework-modules/lib/layout.min.css';
import '@epo/css-framework-modules/lib/utilities.min.css';
import '@epo/css-framework-modules/lib/baseDark.min.css';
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
	// theme: epoTheme,
});
