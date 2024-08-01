import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { Truncated } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
  title: 'Typography/Truncated Span',
  component: Truncated,
  argTypes: {
    styles: {
      table: { category: 'Theme and Layout' },
      control: {
        type: 'select',
        options: ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'C5', 'C5s', 'C6'],
      },
      defaultValue: 'P',
    },
    truncate: {
      table: { category: 'Theme and Layout' },
      control: {
        type: 'number',
      },
      defaultValue: 1,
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

export const TruncatedSpan = (args: any) => {
  return (
    <div className="m-l p-l resizable border border-dashed rounded">
      <Truncated {...args}>Source sans pro Source sans pro Source sans pro Source sans pro</Truncated>
    </div>
  );
};
