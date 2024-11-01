import React from 'react';
import { Card, CardProps } from '..';

export default {
  title: 'Information/Card',
  component: Card,
  argTypes: {
    border: {
      description: '',
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['default', 'light', 'none'],
      },
    },
    borderRounded: {
      description: '',
      table: {
        category: 'Theme and layout',
      },
      control: { type: 'boolean' },
    },
    shadow: {
      description: '',
      table: {
        category: 'Theme and layout',
      },
      control: { type: 'boolean' },
    },
    background: {
      description: '',
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['default', 'transparent', 'primary', 'secondary', 'neutral'],
      },
    },
  },
};

export const _Playground = (args: CardProps) => {
  return (
    <div className="p-m b-m">
      <Card {...args}>Example</Card>
    </div>
  );
};
