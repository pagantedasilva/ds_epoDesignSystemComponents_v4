import React from 'react';

import { EpoFlexlayout, FlexlayoutProps } from '../';

export default {
  title: 'Experimental/EpoFlexLayout',
  component: EpoFlexlayout,
  argTypes: {},
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const ResizingDemo = () => <EpoFlexlayout />;
