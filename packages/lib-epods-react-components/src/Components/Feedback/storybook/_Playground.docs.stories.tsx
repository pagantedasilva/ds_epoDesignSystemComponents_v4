import React from 'react';

import { Feedback, FeedbackProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Feedback',
  component: Feedback,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

const Default = ({ text = 'This is an example of a feedback message', ...args }: FeedbackProps) => {
  return (
    <div className="p-m my-0" style={{ height: '120px', paddingRight: '80px' }}>
      <Feedback {...args} text={text} />
    </div>
  );
};
export const PlaygroundLite = Default.bind({});
PlaygroundLite.args = { displayTitleOnTooltip: true };
