import { themes } from '@storybook/theming';
import React from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { BaseProvider } from '../src/Themes/';
import { Theme } from '../src/Themes/themeProvider/ThemeProvider';
import addHeadWarning from './head-warning'; // BUILD
import { ThemeSwitcherPG } from './ThemeSwitcherPG';
import { Badge } from '../src/Components/Badge'

//* SERVE remove 1st slash to switch between SERVE or BUILD commented section
import '../src/Themes/CssFramework/color-palette/sass/main.scss'; // root
import '../src/Themes/CssFramework/components/sass/components/common';
import '../src/Themes/CssFramework/components/sass/components/primereact';
import '../src/Themes/CssFramework/fontface-epoicons/sass/_epoiconsfull.scss';
import '../src/Themes/CssFramework/fontface-neutral/sass/main.scss';
import '../src/Themes/CssFramework/grid/sass/main.scss'; //layout
import '../src/Themes/CssFramework/iconography/sass/_epoicons.scss';
import '../src/Themes/CssFramework/iconography/sass/_epoiconsfull.scss';
import '../src/Themes/CssFramework/reset/sass/main.scss'; // reset + reboot (new one)
import '../src/Themes/CssFramework/sizing/sass/main.scss'; // root
import '../src/Themes/CssFramework/theme-dark/sass/main.scss'; // baseDark
import '../src/Themes/CssFramework/theme-light/sass/main.scss'; // base
import '../src/Themes/CssFramework/typography/sass/main.scss';
import '../src/Themes/CssFramework/utilities/sass/container.scss';
import '../src/Themes/CssFramework/utilities/sass/main.scss';

// Corporate
// import '../src/Themes/CssFramework/fontface-corporate/sass/main.scss';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/color-palette/sass/main.scss';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/sizing/sass/main.scss';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/theme-light/sass/main.scss';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/components/sass/components/common';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/components/sass/components/primereact';

/*/ // BUILD
import './CSS/reset.min.css'; // root
import './CSS/sizing.min.css'; // root
import './CSS/color-palette.min.css'; // root
import './CSS/theme-light.min.css'; // root
import './CSS/theme-dark.min.css'; // root
import './CSS/fontface-neutral.min.css';
import './CSS/fontface-epoicons-full.min.css';
import './CSS/typography.min.css';
import './CSS/iconography-full.min.css';
import './CSS/components.min.css';
import './CSS/grid.min.css';
import './CSS/utilities.min.css';
import './CSS/container.min.css';

import './CSS-Corporate/color-palette.min.css';
import './CSS-Corporate/sizing.min.css';
import './CSS-Corporate/theme-light.min.css';
import './CSS-Corporate/components.min.css';
//*/

const pjson = require('../package.json');

if (process.env.NODE_ENV === 'development') {
  addHeadWarning('development', 'Under development');
}

const engine = new Styletron({ prefix: 'epo-gsb-' });

export const parameters = {
  exportedParameter: 'exportedParameter',
  a11y: {
    config: {},
    options: {
      checks: { 'color-contrast': { options: { noScroll: true } } },
      restoreScroll: true,
    },
  },
  options: {
    storySort: {
      order: [
        'Design System',
        'CssFramework',
        'Basics',
        ['Button', 'ButtonGroup', 'DropdownButton', 'SplitButton', 'Iconography'],
        'EPO',
        ['Header', 'ApplicationNumber', 'DossierInput', 'Examiner'],
        'Forms',
        ['Input', 'Textarea', 'Checkbox', 'Combobox', 'RadioGroup', 'Toggle', 'Dropdown', 'Datepicker', 'Slider', 'FileUpload'],
        'Navigation',
        'Information',
        'Overlays',
        'Typography',
        'Filters',
        'Product patterns',
        'Utils',
        'Experimental',
        'CssTemplate',
        'Drupal',
        'Seed',
      ],
    },
  },
  controls: { expanded: true },
  // darkMode: {
  //   // Override the corporate dark theme
  //   dark: { ...themes.dark, appBg: '#2f3a40' },
  //   // Override the corporate light theme
  //   light: { ...themes.light, appBg: 'white' },
  //   current: 'neutral',
  //   darkClass: 'dark',
  //   lightClass: 'neutral',
  //   classTarget: 'body',
  //   stylePreview: true,
  // },
  // theme: {
  //   selector: 'body',
  //   dataAttr: 'epo-theme',
  //   /* Put all theme options in
	//   themeOptions. You can name
	//   customeTheme as you want.*/
  //   themeOptions: {
  //     default: '', // empty string for option to get back to default theme
  //     customeNeutralLight: 'light',
  //     customeNeutralDark: 'dark',
  //     customeCoporate: 'corporate',
  //   },
  //   defaultTheme: '',
  // },
};

export const decorators = [
  (Story, options) => {
    return (
      <StyletronProvider value={engine} style={{ height: '100%' }}>
        <BaseProvider theme={Theme} style={{ height: '100%' }}>
          {options?.parameters?.epo === 'drupal-playground' ? (
            <div style={{ height: '100%', backgroundColor: 'var(--epods--color-bg-canvas)' }}>
              <style>{`.docs-story > div { padding: 0;}`}</style>
              <div
                id="epods-version-indicator"
                style={{
                  position: 'absolute',
                  top: '80px',
                  right: '18px',
                  top: '11px',
                  right: '22px',
                  fontSize: '14px',
                  minHeight: '32px !important',
                  maxHeight: '32px !important',
                  minWidth: '42px !important',
                  maxWidth: '52px !important',
                }}
              >
                {pjson.version}
              </div>
              <ThemeSwitcherPG type="global" style={{ height: '100%' }} story={Story}>
                <Story style={{ height: '100%' }} />
              </ThemeSwitcherPG>
            </div>
          ) : (
            <div class="corpora te-theme">
              {options?.parameters?.experimental && <div className="text-right"><Badge theme="red">Experimental</Badge></div>}
              {options?.parameters?.poc && <div className="text-right"><Badge theme="red">Proof of concept</Badge></div>}
              {options?.parameters?.nonstable && <div className="text-right"><Badge theme="red" backgroundColor="var(--epods--color-signal-warning-border)">Non stable</Badge></div>}
              <Story style={{ height: '100%' }} />
            </div>
          )}
        </BaseProvider>
      </StyletronProvider>
    );
  },
];
