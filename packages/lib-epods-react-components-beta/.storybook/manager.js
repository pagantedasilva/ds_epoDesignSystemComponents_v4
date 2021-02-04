import { addons } from '@storybook/addons';
import { themes } from '@storybook/theming';
import epoTheme from './epoTheme';
import '@epo/css-framework-alpha/lib/index.min.css'
import '@epo/css-framework-fonts-alpha/lib/index.min.css'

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