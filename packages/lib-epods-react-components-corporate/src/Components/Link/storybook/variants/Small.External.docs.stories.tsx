import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Variants/Small',
  component: Link,
  argTypes: argTypes,
};

export const SmallExternal = ({ ...args }: LinkProps) => {
  const { href, children } = args;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
      <span style={{ lineHeight: '20px', fontSize: '14px' }}>
        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
        galley of type and scrambled it to make a type specimen book.{' '}
        <Link variant="External" href={href} size="small">
          {children}
        </Link>{' '}
        It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially
        unchanged.
      </span>
    </div>
  );
};
