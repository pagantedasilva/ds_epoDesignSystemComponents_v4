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

export const NormalExternal = ({ ...args }: LinkProps) => {
  const { variant, children, icon, href, size } = args;

  return (
    <span style={{ lineHeight: '24px', fontSize: '16px' }}>
      Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
      galley of type and scrambled it to make a type specimen book.{' '}
      <Link variant={'External'} href={href} size={'normal'}>
        {children}
      </Link>{' '}
      It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially
      unchanged.
    </span>
  );
};
