import React from 'react';
import { LinkProps } from '../..';
import { Link } from '../../index';
import { argTypes } from '../config/argTypes';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export default {
  title: 'Navigation/Link/External',
  component: Link,
  argTypes: argTypes,
};

export const External = ({ ...args }: LinkProps) => {
  const { children, ...otherArgs } = args;
  return (
    <div className="d-flex" style={{ gap: '32px' }}>
      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Normal</div>
        <div className="d-flex" style={{ lineHeight: '24px', fontSize: '16px' }}>
          <Link {...otherArgs} style={{ gap: '2px' }}>
            <MIcon icon={'open_in_new'} size={'24px'} />
            {children}
          </Link>
        </div>
      </div>

      <div className="d-flex flex-column justify-content-between" style={{ gap: '16px' }}>
        <div className="h5">Small</div>
        <div className="d-flex" style={{ lineHeight: '20px', fontSize: '14px' }}>
          <Link {...otherArgs}>
            <MIcon icon={'open_in_new'} size={'20px'} />
            {children}
          </Link>
        </div>
      </div>
    </div>
  );
};
