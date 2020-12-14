import { addons } from '@storybook/addons';
import { themes } from '@storybook/theming';
import epoTheme from './epoTheme';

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
    //theme: themes.light,  
    theme: epoTheme,
});