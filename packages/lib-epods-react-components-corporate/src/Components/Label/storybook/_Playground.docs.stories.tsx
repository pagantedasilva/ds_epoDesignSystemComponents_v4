import React from 'react';
import { Label } from '../index';
import { LabelProps } from '..';
import { argTypes } from './config/argTypes';
import { useStyletron } from '@epo/epods-react-components';

export default {
  title: 'Information/Label',
  component: Label,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: LabelProps) => {
  const { variant = 'regular', mediaIcon = 'Facebook', position = 'left', children } = args;

  const [css] = useStyletron();

  const divClassName = 'position-relative border border-light rounded force-square-width-based';

  const labelClassName = `position-absolute mt-m ${position === 'left' ? css({ left: '0' }) : css({ right: '0' })}`;
  const labelWidth = '300px';

  return (
    <div className={divClassName} style={{ width: labelWidth }}>
      <Label
        variant={variant}
        mediaIcon={mediaIcon}
        position={position}
        className={labelClassName}
      >
        {children}
      </Label>
    </div>
  );
};
