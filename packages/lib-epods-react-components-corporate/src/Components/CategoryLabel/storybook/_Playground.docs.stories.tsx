import React from 'react';
import { StyleObject, useStyletron } from 'styletron-react';
import { CategoryLabel } from '../index';
import { CategoryLabelProps, RequiredProp } from '../types';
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
  const { type = 'regular', platform = 'Facebook', position = 'left', children } = props;

  const [css] = useStyletron();

  const positionMap: Record<RequiredProp<'position'>, Pick<StyleObject, 'left'> | Pick<StyleObject, 'right'>> = {
    left: { left: 0 },
    right: { right: 0 },
  };

  return (
    <div className="position-relative border border-light rounded force-square-width-based" style={{ width: '300px' }}>
      <CategoryLabel
        type={type}
        platform={platform}
        position={position}
        className={`position-absolute mt-m ${css({ ...(type === 'social-media' ? { bottom: '20px', right: '20px' } : positionMap[position]) })}`}
      >
        {children}
      </CategoryLabel>
    </div>
  );
};
