import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Spinner, SpinnerProps } from '..';
export default {
  title: 'Drupal/Information/Spinner',
  component: Spinner,
  argTypes: {
    size: { table: { category: 'Theming and size' }, options: ['small', 'medium', 'large'] },
    theme: { table: { category: 'Theming and size' }, options: ['default', 'error', 'warning', 'inherit'] },
    loadingText: { table: { category: 'Theming and size' }, control: { type: 'boolean' } },
    customSize: { table: { disable: true } },
    customWidth: { table: { disable: true } },
    customTrackColor: { table: { disable: true } },
    customActiveColor: { table: { disable: true } },
    id: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    className: { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ ...args }: SpinnerProps) => (
  <div className="p-m">
    <Spinner {...args} />
  </div>
);
