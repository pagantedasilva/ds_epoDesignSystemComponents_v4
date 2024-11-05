import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export default {
  title: 'Navigation/Link/List',
  component: Link,
  argTypes: argTypes,
};

export const List = ({ ...args }: LinkProps) => {
  const { children, href } = args;

  return (
    <div className="d-flex" style={{ gap: '32px' }}>
      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Normal</div>
        <div className="d-flex" style={{ gap: '6px', lineHeight: '24px', fontSize: '16px' }}>
          <MIcon icon={'open_in_new'} size={'24px'} />
          <Link href={href}>{children}</Link>
        </div>
      </div>

      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Small</div>
        <div className="d-flex" style={{ gap: '6px', lineHeight: '20px', fontSize: '14px' }}>
          <MIcon icon={'open_in_new'} size={'20px'} />
          <Link href={href}>{children}</Link>
        </div>
      </div>
    </div>
  );
};
