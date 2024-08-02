import * as React from 'react';

import { BaseProvider } from 'baseui';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

// const engine = new Styletron();
const engine = new Styletron({ prefix: 'epo_' });

export const resizeWindow = (x: number) => {
  window = Object.assign(window, { innerWidth: x });
  window.dispatchEvent(new Event('resize'));
};

export const withStyletronProvider = (Component: React.ComponentType<any>) =>
  function withStyletronProviderHOC(props: {}) {
    return (
      <StyletronProvider value={engine}>
        <Component {...props} />
      </StyletronProvider>
    );
  };

export const withThemeProvider = (Component: React.ComponentType<any>) =>
  function withThemeProviderHOC(props: {}) {
    return (
      <BaseProvider theme={Theme}>
        <Component {...props} />
      </BaseProvider>
    );
  };

export const wrappedWithTheme = (Component: any) => withStyletronProvider(withThemeProvider(() => Component));
