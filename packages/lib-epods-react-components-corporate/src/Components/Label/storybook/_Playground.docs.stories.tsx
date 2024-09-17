import React from 'react';
import { Label } from '../index';
import { LabelProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Label',
  component: Label,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: LabelProps) => {
  const { variant, labelText, mediaIcon, position } = args;

  return (
    <div>
      <Label variant={variant} labelText={labelText} mediaIcon={mediaIcon} position={position}>
        {/* Si es social-media y mediaIcon existe, renderizamos el icono */}
        {variant === 'social-media' && mediaIcon ? mediaIcon.toLowerCase() : labelText}
      </Label>
    </div>
  );
};
