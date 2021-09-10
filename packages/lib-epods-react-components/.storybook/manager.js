import { addons } from '@storybook/addons';
import epoTheme from './epoTheme';
/* import '../src/Themes/CssFramework/reset/sass/main.scss';
import '../src/Themes/CssFramework/root/sass/main.scss';
import '../src/Themes/CssFramework/base/sass/main.scss';
import '../src/Themes/CssFramework/fontfaces/sass/main.scss';
import '../src/Themes/CssFramework/typography/sass/main.scss';
import '../src/Themes/CssFramework/components/sass/main.scss';
import '../src/Themes/CssFramework/layout/sass/main.scss';
import '../src/Themes/CssFramework/utilities/sass/main.scss';
import '../src/Themes/CssFramework/baseDark/sass/main.scss'; */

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
