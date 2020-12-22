import { document } from 'global';
import React, { Fragment, useEffect } from 'react';
import {
    Global,
    ThemeProvider,
    themes,
    createReset,
    convert,
    styled,
    useTheme,
  } from '@storybook/theming';
// import { withCssResources } from '@storybook/addon-cssresources';  
import { DocsPage } from '@storybook/addon-docs/blocks';

import addHeadWarning from './head-warning';

if (process.env.NODE_ENV === 'development') {
    addHeadWarning('development', 'Under development');
}

  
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
        /* storySort: (a, b) =>
        a[1].kind === b[1].kind ? 0 : a[1].id.localeCompare(b[1].id, undefined, { numeric: true }), */
        storySort: {
            order: ['Intro', 'Pages', ['Home', 'Login', 'Admin'], 'Components', ['Basic', 'Form', 'Navigation', 'Information', 'Overlay']]
        }
    },
    docs: {
      theme: themes.light,
      page: () => <DocsPage subtitleSlot={({ kind }) => `Subtitle: ${kind}`} />,
    },
    backgrounds: {
      values: [
        { name: 'white', value: '#fff' },
        { name: 'lightgray', value: '#f9f9f9' },
        { name: 'gray', value: '#f2f2f2' },
        { name: 'dark', value: '#333' },
      ],
    },
    /*
    layout: 'centered'
        centered: center the component horizontally and vertically in the Canvas
        fullscreen: allow the component to expand to the full width and height of the Canvas
        padded: Add extra padding around the component */
  };
