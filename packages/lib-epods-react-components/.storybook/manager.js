import { addons } from '@storybook/addons';
import EpoTheme from './epoTheme';


import '../lib/CSS/color-palette.min.css'; // root
import '../lib/CSS/fontface-neutral.min.css';
import '../lib/CSS/sizing.min.css'; // root
import '../lib/CSS/typography.min.css';
import '../lib/CSS/utilities.min.css';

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
  sidebar: {
    showRoots: true,
  },
  theme: EpoTheme,
});
