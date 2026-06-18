import React from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Badge } from '../src/Components/Badge';
import { BaseProvider } from '../src/Themes/';
import { Theme } from '../src/Themes/themeProvider/ThemeProvider';
import addHeadWarning from './head-warning'; // BUILD
import { ThemeSwitcherPG } from './ThemeSwitcherPG';

import '../src/Themes/CssFramework/color-palette/sass/main.scss'; // root
import '../src/Themes/CssFramework/components/sass/components/common';
import '../src/Themes/CssFramework/components/sass/components/primereact';
import '../src/Themes/CssFramework/fontface-epoicons/sass/_epoicons.scss';
import '../src/Themes/CssFramework/iconography/sass/_epoicons.scss';
import '../src/Themes/CssFramework/fontface-neutral/sass/main.scss';
import '../src/Themes/CssFramework/grid/sass/main.scss'; //layout

import '../src/Themes/CssFramework/fontface-epoicons/sass/_epoiconsv3_woff2.scss';
import '../src/Themes/CssFramework/iconography/sass/_epoiconsv3_storybook.scss';

import '../src/Themes/CssFramework/reset/sass/main.scss'; // reset + reboot (new one)
import '../src/Themes/CssFramework/sizing/sass/main.scss'; // root
import '../src/Themes/CssFramework/theme-dark/sass/main.scss'; // baseDark
import '../src/Themes/CssFramework/theme-light/sass/main.scss'; // base
import '../src/Themes/CssFramework/typography/sass/main.scss';
import '../src/Themes/CssFramework/utilities/sass/container.scss';
import '../src/Themes/CssFramework/utilities/sass/main.scss';

// Corporate
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/color-palette/sass/main.scss';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/components/sass/components/common';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/components/sass/components/primereact';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/sizing/sass/main.scss';
// import '../../lib-epods-react-components-corporate/src/Themes/CssFramework/theme-light/sass/main.scss';
// import '../src/Themes/CssFramework/fontface-corporate/sass/main.scss';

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
        ['Header', 'ApplicationNumber', 'Examiner'],
        'Forms',
        [
          'Input',
          'Textarea',
          'Checkbox',
          'Combobox',
          'RadioGroup',
          'Toggle',
          'Dropdown',
          'Datepicker',
          'Slider',
          'FileUpload',
        ],
        'Navigation',
        'Information',
        ['ApplicationNumber', 'Avatar', 'Badge', 'Card', 'Datatable', 'PlaygroundLite', '*'],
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
  theme: {
    selector: 'body',
    dataAttr: 'epo-theme',
    /* Put all theme options in
	  themeOptions. You can name
	  customeTheme as you want.*/
    themeOptions: {
      default: '', // empty string for option to get back to default theme
      customeNeutralLight: 'light',
      customeNeutralDark: 'dark',
      customeCoporate: 'corporate',
    },
    defaultTheme: '',
  },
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
            <div className="corporate-theme">
              {options?.parameters?.experimental && (
                <div className="text-right">
                  <Badge theme="red">Experimental</Badge>
                </div>
              )}
              {options?.parameters?.poc && (
                <div className="text-right">
                  <Badge theme="red">Proof of concept</Badge>
                </div>
              )}
              {options?.parameters?.nonstable && (
                <div className="text-right">
                  <Badge theme="red" backgroundColor="var(--epods--color-signal-warning-border)">
                    Non stable
                  </Badge>
                </div>
              )}
              <Story style={{ height: '100%' }} />
            </div>
          )}
        </BaseProvider>
      </StyletronProvider>
    );
  },
];
