import React from 'react';
import { useStyletron } from 'styletron-react';
import { CategoryLabel } from '../index';
import { CategoryLabelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/CategoryLabel',
  component: CategoryLabel,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = (props: CategoryLabelProps) => {
  const { type = 'regular', platform = 'Facebook', children } = props;

  const [css] = useStyletron();

  return (
    <div className="position-relative border border-light rounded force-square-width-based" style={{ width: '300px' }}>
      <CategoryLabel
        type={type}
        platform={platform}
        className={`position-absolute mt-m ${css({ ...(type === 'social-media' ? { bottom: '20px', right: '20px' } : { left: 0 }) })}`}
      >
        {children}
      </CategoryLabel>
    </div>
  );
};
