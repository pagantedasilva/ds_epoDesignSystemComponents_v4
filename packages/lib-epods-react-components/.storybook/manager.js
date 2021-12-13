import { addons } from '@storybook/addons';
import epoTheme from './epoTheme';
import './manager-head.css';

import '../lib/CSS/sizing.min.css'; // root
import '../lib/CSS/color-palette.min.css'; // root
import '../lib/CSS/fontface-neutral.min.css';
import '../lib/CSS/typography.min.css';
import '../lib/CSS/utilities.min.css';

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
