import { ArgTypes } from '@storybook/addons';
import React from 'react';
import { AppSwitcherWrapperProps } from '../../types';

export const argTypes: Partial<ArgTypes<React.FC<AppSwitcherWrapperProps>>> = {
  apiResponse: {
    description:
      'Raw API response to transform internally using EPO_APP_METADATA. If null, renders empty AppSwitcher. Note: Fetching data is the responsibility of the consuming project.',
    control: { type: 'object' },
    table: {
      type: { summary: 'AugmentedApiResponse | null' },
      defaultValue: { summary: 'null' },
    },
  },
  customMetadataOverrides: {
    description:
      'Metadata overrides for customization. Only url, target, and useExternalNavigation can be overridden. Other fields are read-only from EPO_APP_METADATA.',
    control: { type: 'object' },
    table: {
      type: { summary: 'CustomMetadataOverrides' },
      defaultValue: { summary: 'undefined' },
    },
  },
  onTransformSuccess: {
    description:
      'Callback invoked when data transformation succeeds. Provides statistics about the transformation (e.g., matched/unmatched apps).',
    control: false,
    table: {
      type: { summary: '(stats: StatEntity) => void' },
      defaultValue: { summary: 'undefined' },
    },
  },
  onTransformError: {
    description: 'Callback invoked when data transformation fails. Use this to handle/log transformation errors.',
    control: false,
    table: {
      type: { summary: '(error: Error) => void' },
      defaultValue: { summary: 'undefined' },
    },
  },
  'AppSwitcher properties': {
    description: `API of the underlying AppSwitcher component is available via [link](https://designsystem.apps.epo.org/storybook/neutral/4/index.html?path=/story/epo-appswitcher--playground-lite)`,
    table: {
      category: 'Underlying component properties',
    },
  },
};
