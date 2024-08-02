import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Spinner, SpinnerProps } from '../index';

export default {
  title: 'Information/Spinner/Theme and layout/Custom',
  component: Spinner,
  argTypes: {
    presetSize: { table: { category: 'Theming and size' } },
    theme: { table: { category: 'Theming and size' } },
    size: { table: { category: 'Theming and size' } },
    id: { table: { category: 'Root item properties' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Custom = (args: SpinnerProps) => {
  return (
    <Spinner customSize="20px" customWidth="10px" customTrackColor="purple" customActiveColor="#ffe0e0" {...args} />
  );
};
