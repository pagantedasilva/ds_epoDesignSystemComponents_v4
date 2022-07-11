import { addons } from '@storybook/addons';
import EpoTheme from './EpoTheme';
//import './manager-head.css';
//* SERVE
import '../lib/CSS/sizing.min.css'; // root
import '../lib/CSS/color-palette.min.css'; // root
import '../lib/CSS/fontface-neutral.min.css';
import '../lib/CSS/typography.min.css';
import '../lib/CSS/utilities.min.css';
import { themes } from '@storybook/theming';
/*/ // BUILD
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
	panelPosition: 'bottom',
	sidebarAnimations: false,
	enableShortcuts: false,
	isToolshown: true,
	selectedPanel: undefined,
	initialActive: 'sidebar',
	//showToolbar: true,
	// toolbar: {
	// 	title: { hidden: false },
	// 	zoom: { hidden: false },
	// 	eject: { hidden: false },
	// 	copy: { hidden: false },
	// 	fullscreen: { hidden: false },
	// },
	showRoots: true,
	theme: EpoTheme,
	//theme: themes.,
});
