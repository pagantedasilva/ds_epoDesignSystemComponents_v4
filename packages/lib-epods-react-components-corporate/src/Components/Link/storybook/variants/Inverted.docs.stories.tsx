import React from 'react';
import { Meta, Story } from '@storybook/react';
import { LinkProps } from '../../types';
import { invertedArgTypes } from '../config/argTypes';
import { Link } from '../../index';

export default {
  title: 'Navigation/Link',
  component: Link,
  decorators: [
    (Story) => (
      <div
        style={{
          background: 'var(--epods--color-corporate-cool-grey-15)',
          padding: 20,
          display: 'flex',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Inverted variants are designed for dark or strongly coloured surfaces. Use `color="inverted"` when placing links on dark backgrounds.',
      },
    },
  },
  argTypes: {
    ...invertedArgTypes,
  },
} as Meta;

const Template: Story<LinkProps> = (args) => <Link {...args} />;

export const Inverted = Template.bind({});
Inverted.args = {
  href: '#',
  children: 'Learn more',
  color: 'inverted',
  size: 'default',
};
Inverted.parameters = {
  docs: {
    description: {
      story: 'Inverted link without any icon',
    },
  },
};

export const InvertedWithIcon = Template.bind({});
InvertedWithIcon.args = {
  href: '#',
  children: 'Learn more',
  color: 'inverted',
  size: 'default',
  hasIcon: 'before',
  icon: 'open_in_new',
};
InvertedWithIcon.parameters = {
  docs: {
    description: {
      story: 'Inverted link with icon',
    },
  },
};
