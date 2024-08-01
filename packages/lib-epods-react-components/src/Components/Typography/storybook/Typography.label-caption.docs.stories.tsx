import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { Caption, Label, Truncated } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
  title: 'Typography/Label Caption',
  component: Truncated,
  argTypes: {
    size: {
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
    },
    truncate: {
      table: { category: 'Theme and Layout' },
      control: {
        type: 'number',
      },
      defaultValue: 1,
    },
    $as: {
      table: { category: 'Label' },
      control: { type: 'select', options: ['default', 'a'] },
      defaultValue: '',
    },
    href: {
      table: { category: 'Label' },
      control: {
        type: 'text',
      },
      defaultValue: '',
    },
    tooltipIgnoreBoundary: {
      table: { category: 'Tooltip' },
      control: {
        type: 'boolean',
      },
      defaultValue: true,
    },
    tooltipPlacement: {
      table: { category: 'Tooltip' },
      control: {
        type: 'select',
        options: ['top', 'bottom', 'left', 'right', 'auto'],
      },
      defaultValue: 'auto',
    },
  },
  parameters: {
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

export const LabelCaption = (args: any) => {
  return (
    <div className="m-l p-l resizable border border-dashed rounded">
      <Label {...args}>Source sans pro</Label>
      <PlaceholderComponent />
      <Caption {...args}>Neutral typography</Caption>
    </div>
  );
};
