import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react';
import React from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { ThemeSwitcherPG } from '../packages/lib-epods-react-components/.storybook/ThemeSwitcherPG';
import componentsPackageInfo from '../packages/lib-epods-react-components/package.json';
import { BaseProvider } from '../packages/lib-epods-react-components/src/Themes';
import { Theme } from '../packages/lib-epods-react-components/src/Themes/themeProvider/ThemeProvider';

import '../packages/lib-epods-react-components/src/Themes/CssFramework/color-palette/sass/main.scss'; // root
import '../packages/lib-epods-react-components/src/Themes/CssFramework/components/sass/components/common';
// import '../packages/lib-epods-react-components/src/Themes/CssFramework/components/sass/components/primereact';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/fontface-epoicons/sass/_epoiconsfull.scss';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/fontface-neutral/sass/main.scss';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/grid/sass/main.scss'; //layout
import '../packages/lib-epods-react-components/src/Themes/CssFramework/iconography/sass/_epoicons.scss';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/iconography/sass/_epoiconsfull.scss';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/reset/sass/main.scss'; // reset + reboot (new one)
import '../packages/lib-epods-react-components/src/Themes/CssFramework/sizing/sass/main.scss'; // root
import '../packages/lib-epods-react-components/src/Themes/CssFramework/theme-dark/sass/main.scss'; // baseDark
import '../packages/lib-epods-react-components/src/Themes/CssFramework/theme-light/sass/main.scss'; // base
import '../packages/lib-epods-react-components/src/Themes/CssFramework/typography/sass/main.scss';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/utilities/sass/container.scss';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/utilities/sass/main.scss';
import '../packages/lib-epods-react-components/src/Themes/CssFramework/utilities/sass/vendors/utilities_responsive.scss';

const engine = new Styletron({ prefix: 'epo-gsb-' });

const decorators: any = [
  withThemeByClassName({
    themes: {
      light: 'light',
      dark: 'dark',
    },
    defaultTheme: 'light',
    parentSelector: 'body',
  }),
  (Story, options) => {
    return (
      <StyletronProvider value={engine}>
        <BaseProvider theme={Theme}>
          {options?.parameters?.epo === 'drupal-playground' ? (
            <div style={{ height: '100%', backgroundColor: 'var(--epods--color-bg-canvas)' }}>
              <style>{`.docs-story > div { padding: 0;}`}</style>
              <div
                id="epods-version-indicator"
                style={{
                  position: 'absolute',
                  top: '80px',
                  right: '18px',
                  fontSize: '14px',
                  minHeight: '32px !important',
                  maxHeight: '32px !important',
                  minWidth: '42px !important',
                  maxWidth: '52px !important',
                }}
              >
                {componentsPackageInfo.version}
              </div>
              <ThemeSwitcherPG type="global" style={{ height: '100%' }} story={Story}>
                <Story style={{ height: '100%' }} />
              </ThemeSwitcherPG>
            </div>
          ) : (
            <Story className="" style={{ height: '100%' }} />
          )}
        </BaseProvider>
      </StyletronProvider>
    );
  },
];

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
  },
  decorators: decorators,
};

export default preview;
