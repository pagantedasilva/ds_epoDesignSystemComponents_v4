import { addons } from '@storybook/addons';
import EpoTheme from './epoTheme';

//* SERVE
import '../lib/CSS/sizing.min.css'; // root
import '../lib/CSS/color-palette.min.css'; // root
import '@epo/epods-react-components-neutral/lib/CSS/fontface-neutral.min.css';
import '@epo/epods-react-components-neutral/lib/CSS/typography.min.css';
import '@epo/epods-react-components-neutral/lib/CSS/utilities.min.css';
import './dark.css'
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
	showRoots: true,
	theme: EpoTheme,
});
