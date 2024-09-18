import React from 'react';
import { Label } from '../index';
import { LabelProps } from '..';
import { argTypes } from './config/argTypes';
import { CssSyntaxError } from 'postcss';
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
  const { variant, labelText, mediaIcon, position } = args;

  const [css] = useStyletron()

  return (
    <div className="position-relative border border-light rounded force-square-width-based" style={{width: '300px'}}>
      <Label variant={variant} labelText={labelText} mediaIcon={mediaIcon} position={position} 
      className={`position-absolute  mt-m ${position == 'left' ? css({left: '0'}) : css({right: '0'})}`}>
        {/* Si es social-media y mediaIcon existe, renderizamos el icono */}
        {variant === 'social-media' && mediaIcon ? mediaIcon.toLowerCase() : labelText}
      </Label>
    </div>
  );
};
