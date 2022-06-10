import { addons } from '@storybook/addons';
import epoTheme from './epoTheme';
//import './manager-head.css';
/* SERVE
import './CSS/sizing.min.css'; // root
import './CSS/color-palette.min.css'; // root
import './CSS/fontface-neutral.min.css';
import './CSS/typography.min.css';
import './CSS/utilities.min.css';
//*/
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
	//theme: themes.dark,
	theme: epoTheme,
});
