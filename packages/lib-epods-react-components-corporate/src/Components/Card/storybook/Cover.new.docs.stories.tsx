import React from 'react';
import { Card } from '../index';
import { CoverPattern, CoverProps } from './patterns/Cover';
import { coverArgTypes as argTypes } from './patterns/Cover/argTypes';

const PATTERN_SOURCE_PATH = 'src/Components/Card/storybook/patterns/Cover';

const defaultProps: CoverProps = {
  backgroundImage: 'https://picsum.photos/1376/574',
  title: 'Lorem ipsum dolor sit amet',
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  actions: [
    { type: 'button', text: 'Primary action', icon: 'open_in_new' },
    { type: 'button', text: 'Secondary action', icon: 'open_in_new' },
    { type: 'link', text: 'click_me', href: 'https://google.com' },
  ],
  icon: 'person',
};

export default {
  title: 'Information/Card/Variants',
  component: Card,
  argTypes: argTypes,
  parameters: {
    docs: {
      description: {
        component: `Cover pattern built from corporate \`Card\`, styletron layout, and composed media, copy, actions, and footer link.\n\nPattern source: \`${PATTERN_SOURCE_PATH}\``,
      },
    },
  },
};

export const Cover = (args: CoverProps) => <CoverPattern {...args} />;

Cover.args = defaultProps;
