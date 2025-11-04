import { addons } from '@storybook/addons';
import EpoTheme from './epoTheme';
const pjson = require('../package.json');

import '../lib/CSS/color-palette.min.css'; // root
import '../lib/CSS/fontface-neutral.min.css';
import '../lib/CSS/sizing.min.css'; // root
import '../lib/CSS/typography.min.css';
import '../lib/CSS/utilities.min.css';

addons.register('DS/version-badge', () => {
  const version = pjson.version;
  const dataAttr = 'data-sb-id';
  const attrValue = 'neutral';

  let style = document.head.querySelector(`style[${dataAttr}="${attrValue}"]`);

  const content = `
    div#storybook-explorer-menu::before {
      content: 'Version ${version.substring(0, version.lastIndexOf('.'))}';
    }
  `;
  if (style) {
    style.textContent = content;
  } else {
    style = document.createElement('style');
    style.setAttribute(dataAttr, attrValue);
    style.textContent = content;
    document.head.appendChild(style);
  }
});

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
