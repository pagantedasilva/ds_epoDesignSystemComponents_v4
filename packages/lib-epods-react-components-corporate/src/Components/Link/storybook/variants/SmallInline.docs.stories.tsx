import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Variants/Small',
  component: Link,
  argTypes: argTypes,
};

export const SmallInline = ({ ...args }: LinkProps) => {
  const { variant, label, icon, href, size } = args;

  return (
    <span style={{ lineHeight: '20px', fontSize: '14px' }}>
      Lorem Ipsum has been the industry's standard dummy text ever since the{' '}
      <Link variant="Inline" href={href} size="small">
        1500's
      </Link>
      , when an unknown printer took a...
    </span>
  );
};
