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
      defaultValue: 'List',
    },
    icon: {
      table: { category: 'Content' },
      description: "Icon: Only for the 'LIst' variant",
      control: { type: 'text' },
      defaultValue: 'check_circle',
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

export const NormalLinkList = ({ ...args }: LinkProps) => {
  const { variant, label, icon, url, size } = args;

  return (
    <>
      <Link variant={variant} icon={icon} url={url} size={size}>
        Link 1
      </Link>
      <Link variant={variant} icon={icon} url={url} size={size}>
        Link2
      </Link>
      <Link variant={variant} icon={icon} url={url} size={size}>
        Link3
      </Link>
    </>
  );
};
