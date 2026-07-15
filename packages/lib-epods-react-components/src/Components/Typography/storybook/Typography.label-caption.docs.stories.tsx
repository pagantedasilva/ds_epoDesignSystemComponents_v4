import React from 'react';
import { Caption, Label } from '..';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';
import { labelCaptionArgTypes, MARGIN_BOTTOM_DEPRECATION_NOTE } from './config/argTypes';

export default {
  title: 'Typography/Label Caption',
  component: Label,
  argTypes: labelCaptionArgTypes,
  parameters: {
    docs: {
      description: {
        component: MARGIN_BOTTOM_DEPRECATION_NOTE,
      },
    },
  },
};

export const LabelCaption = (args: any) => {
  return (
    <div className="m-l p-l resizable border border-dashed rounded">
      <Label {...args} truncate={1}>
        Source sans pro
      </Label>
      <PlaceholderComponent />
      <Caption {...args} limitWidth truncate={1}>
        Neutral typography long caption content should be truncated
      </Caption>
    </div>
  );
};
