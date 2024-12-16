import { themes } from '@storybook/theming';
import React from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { BaseProvider } from '../../lib-epods-react-components/src/Themes/';
import { Theme } from '../../lib-epods-react-components/src/Themes/themeProvider/ThemeProvider';
import addHeadWarning from './head-warning'; // BUILD
import { ThemeSwitcherPG } from './ThemeSwitcherPG';

//* SERVE remove 1st slash to switch between SERVE or BUILD commented section

// RESETS
import '@epo/epods-react-components/lib/CSS/reset.min.css'; // reset + reboot (new one)

// FOUNDATIONS
import '@epo/epods-react-components/lib/CSS/color-palette.min.css'; // root
import '../src/Themes/CssFramework/color-palette/sass/main.scss'; // root
import '@epo/epods-react-components/lib/CSS/sizing.min.css'; // root
import '../src/Themes/CssFramework/sizing/sass/main.scss'; // root
import '../src/Themes/CssFramework/typography/sass/main.scss'; // root

// CSS FONTS AND ICON
import '@epo/epods-react-components/lib/CSS/fontface-neutral.min.css';
import '../src/Themes/CssFramework/fontface-corporate/sass/main.scss';
import '@epo/epods-react-components/lib/CSS/typography.min.css';
import '@epo/epods-react-components/lib/CSS/fontface-epoicons-full.min.css';
import '@epo/epods-react-components/lib/CSS/iconography-full.min.css';

// THEME
import '@epo/epods-react-components/lib/CSS/theme-light.min.css';
import '../src/Themes/CssFramework/theme-light/sass/main.scss'; // base
import '@epo/epods-react-components/lib/CSS/components.min.css';
import '../src/Themes/CssFramework/components/sass/components/common/index.scss';
import '../src/Themes/CssFramework/components/sass/components/primereact/index.scss';
import './dark.css';

// CSS UTILITIES
import '@epo/epods-react-components/lib/CSS/utilities.min.css';
import '../src/Themes/CssFramework/utilities/sass/main.scss';
import '@epo/epods-react-components/lib/CSS/container.min.css';
import '@epo/epods-react-components/lib/CSS/utilities-responsive.min.css';
import '@epo/epods-react-components/lib/CSS/grid.min.css'; //layout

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
import './CSS/utilities-responsive.min.css';
import './CSS/container.min.css';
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
        'Intro',
        'ComponentsLibrary',
        ['GettingStarted'],
        ['Instalation', 'SimpleReactApp', 'ShadowRoot', 'StylingWithStyletron'],
        'Pages',
        ['CssFramework', 'Home', 'Login', 'Admin'],
        'Components',
        'Basics',
        ['Button', 'ButtonGroup', 'DropdownButton', 'SplitButton', 'Iconography'],
        'EPO',
        ['Header', 'ApplicationNumber', 'DossierInput', 'Examiner'],
        'Forms',
        ['Input', 'Textarea', 'Checkbox', 'RadioGroup', 'Toggle', 'Dropdown', 'Datepicker', 'Slider', 'FileUpload'],
        'Navigation',
        'Information',
        'Overlays',
        'Filters',
        'Experimental',
        'CssFramework',
        'Drupal',
      ],
    },
  },
  controls: { expanded: true },
  darkMode: {
    // Override the corporate dark theme
    dark: { ...themes.light, appBg: 'white' },
    // Override the corporate light theme
    light: { ...themes.light, appBg: 'white' },
    current: 'light',
    darkClass: 'dark',
    lightClass: 'light',
    classTarget: 'body',
    stylePreview: true,
  },
  theme: {
    selector: 'body',
    dataAttr: 'epo-theme',
    /* Put all theme options in
	  themeOptions. You can name
	  customeTheme as you want.*/
    themeOptions: {
      customeCoporate: 'corporate',
      customeLight: 'light',
      customeITC: 'itc',
    },
  },
};

export const decorators = [
  
  (Story, options) => {
    const theme = parameters?.theme?.defaultTheme || 'corporate';
  
  React.useEffect(() => {
    document.body.setAttribute('epo-theme', theme);
  }, [theme]);
  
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
              <Story style={{ height: '100%' }} />
            </div>
          )}
        </BaseProvider>
      </StyletronProvider>
    );
  },
];
