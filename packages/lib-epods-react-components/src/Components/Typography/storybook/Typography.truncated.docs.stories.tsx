import React from 'react';
import { Truncated } from '..';
import { truncatedArgTypes, MARGIN_BOTTOM_DEPRECATION_NOTE } from './config/argTypes';

export default {
  title: 'Typography/Truncated Span',
  component: Truncated,
  argTypes: truncatedArgTypes,
  parameters: {
    docs: {
      description: {
        component: MARGIN_BOTTOM_DEPRECATION_NOTE,
      },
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
