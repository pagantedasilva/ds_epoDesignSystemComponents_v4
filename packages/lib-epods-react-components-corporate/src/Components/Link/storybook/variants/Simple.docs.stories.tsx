import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Navigation/Link/Simple',
  component: Link,
  argTypes: argTypes,
};

export const Simple = ({ ...args }: LinkProps) => {
  const { children, href } = args;

  return (
    <div className="d-flex" style={{ gap: '32px' }}>
      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Normal</div>
        <div style={{ lineHeight: '24px', fontSize: '16px' }}>
          <Link href={href}>{children}</Link>
        </div>
      </div>
      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Small</div>
        <div style={{ lineHeight: '20px', fontSize: '14px' }}>
          <Link href={href}>{children}</Link>
        </div>
      </div>
    </div>
  );
};
