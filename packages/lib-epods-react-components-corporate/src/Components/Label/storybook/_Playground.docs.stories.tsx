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
  const { variant='regular', labelText, mediaIcon='Facebook', position='left' } = args;

  const [css] = useStyletron();

  const divClassName =
    variant !== 'social-media'
      ? 'position-relative border border-light rounded force-square-width-based'
      : '';

      const labelClassName =
    variant !== 'social-media'
      ? `position-absolute mt-m ${position === 'left' ? css({ left: '0' }) : css({ right: '0' })}`
      : '';

  const labelWidth = variant === 'social-media' ? '32px' : '300px';

  return (
    <div
      className={divClassName}
      style={{ width: labelWidth }}
    >
      <Label variant={variant} labelText={labelText} mediaIcon={mediaIcon} position={position} className={labelClassName}>
        {/* Si es social-media y mediaIcon existe, renderizamos el icono */}
        {variant === 'social-media' && mediaIcon ? mediaIcon : labelText}
      </Label>
    </div>
  );
};
