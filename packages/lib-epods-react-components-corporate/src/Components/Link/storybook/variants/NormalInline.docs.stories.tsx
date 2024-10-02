import React from 'react';
import { Link } from '../../index';
import { LinkProps } from '../..';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Variants/Normal',
  component: Link,
  argTypes: {
    variant: {
      table: { category: 'Theming and layout', disable: false },
      options: ['Standalone', 'External', 'List', 'Inline'],
      description: 'Use the links (either variant) to connect users to a different page or further information',
      control: { type: 'select', options: ['Standalone', 'External', 'List', 'Inline'] },
      defaultValue: 'Inline',
    },
    icon: {
      table: { category: 'Content' },
      description: "Icon: Only for the 'LIst' variant",
      control: { type: 'text' },
      defaultValue: 'open_in_new',
    },
    label: {
      table: { category: 'Content' },
      description: 'Label: describes where the user is linked or what the link contains',
      control: { type: 'text' },
      defaultValue: 'Label text',
    },
    url: {
      table: { category: 'Content' },
      description: 'URL',
      control: { type: 'text' },
      defaultValue: '#',
    },
    size: {
      table: { category: 'Theming and layout', disable: false },
      options: ['normal', 'small'],
      description: 'Link size',
      control: { type: 'select', options: ['normal', 'small'] },
      defaultValue: 'normal',
    },
  },
  args: {
    // story: 'prod',
  },
};

export const NormalInline = ({ ...args }: LinkProps) => {
  const { variant, label, icon, url, size} = args;

  return (
      <span style={{ height: '24px', fontSize: '16px'}}>
        Lorem Ipsum has been the industry's standard dummy text ever since the{' '}
      <Link variant={variant} url={url} size={size}>
        1500's
      </Link>
      , when an unknown printer took a...
      </span>
  );
};
