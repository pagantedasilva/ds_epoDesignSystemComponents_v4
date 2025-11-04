import { addons } from '@storybook/addons';
import EpoTheme from './epoTheme';
const pjson = require('../package.json');

//* SERVE
import '../lib/CSS/sizing.min.css'; // root
import '../lib/CSS/color-palette.min.css'; // root
import '@epo/epods-react-components/lib/CSS/fontface-neutral.min.css';
import '@epo/epods-react-components/lib/CSS/typography.min.css';
import '@epo/epods-react-components/lib/CSS/utilities.min.css';
import './dark.css';
// import { themes } from '@storybook/theming';
/*/ // BUILD
import './CSS/sizing.min.css'; // root
import './CSS/color-palette.min.css'; // root
import './CSS/fontface-neutral.min.css';
import './CSS/typography.min.css';
import './CSS/utilities.min.css';
//*/

addons.register('DS/corporate-version-badge', () => {
  const version = pjson.version;
  const dataAttr = 'data-sb-id';
  const attrValue = 'corporate';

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
  showRoots: true,
  theme: EpoTheme,
});
