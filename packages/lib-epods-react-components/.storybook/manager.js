import { addons } from '@storybook/addons';
import epoTheme from './epoTheme';
//import './manager-head.css';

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
