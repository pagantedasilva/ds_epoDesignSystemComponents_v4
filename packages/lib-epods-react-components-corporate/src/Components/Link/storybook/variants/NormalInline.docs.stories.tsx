import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Variants/Normal',
  component: Link,
  argTypes: argTypes,
  args: {
    // story: 'prod',
  },
};

export const NormalInline = ({ ...args }: LinkProps) => {
  const { variant, label, icon, href, size } = args;

  return (
    <span style={{ lineHeight: '24px', fontSize: '16px' }}>
      Lorem Ipsum has been the industry's standard dummy text ever since the{' '}
      <Link variant="Inline" href={href} size={'normal'}>
        1500's
      </Link>
      , when an unknown printer took a...
    </span>
  );
};
