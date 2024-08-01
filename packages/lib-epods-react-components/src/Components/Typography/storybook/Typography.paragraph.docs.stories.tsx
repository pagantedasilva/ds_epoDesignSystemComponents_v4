import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { Paragraph as _Paragraph } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
  title: 'Typography/Paragraph',
  component: _Paragraph,
  argTypes: {
    size: {
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
    },
    truncate: { type: 'number' },
    columnWidth: { type: 'number' },
    columnCount: { type: 'number' },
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

export const Paragraph = (args: any) => {
  return (
    <div className="m-l p-l">
      <_Paragraph {...args}>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </_Paragraph>
    </div>
  );
};
