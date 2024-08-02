import React from 'react';
import { ShowMorePanel } from '../index';
import { ShowMorePanelProps } from '../types';

export default {
  title: 'Information/ShowMore/Playground',
  component: ShowMorePanel,
  argTypes: {
    text: {
      description: 'The text content to be displayed in the panel.',
      type: 'text',
    },
    maxChars: {
      description: 'The maximum number of characters to display before the text is truncated.',
      type: 'number',
    },
    extraChars: {
      description:
        'The number of additional characters to show when the "More" action is triggered. This is optional and defaults to 0 if not provided.',
      type: 'number',
    },
    textStyles: {
      description:
        'Additional styles to be applied to the text. This can include CSS properties as an object. It is optional and defaults to an empty object if not provided.',
      type: 'object',
    },
    isButton: {
      description:
        'Indicates whether the "More" / "Less" toggle should be rendered as a button. If true, it renders the toggle as a button element for better accessibility. This is optional and defaults to false if not provided.',
      type: 'boolean',
    },
  },
  args: {
    story: 'prod',
  },
};

export const Playground = ({ ...args }: ShowMorePanelProps) => {
  return (
    <div
      className="p-m my-0"
      style={{
        maxWidth: '476px',
      }}
    >
      <ShowMorePanel {...args} />
    </div>
  );
};

Playground.args = {
  text: 'This is a very long text that we want to truncate with a ShowMoreButton component. The full text is only revealed when the button is clicked.',
  maxChars: 30,
  extraChars: 30,
  isButton: false,
};
