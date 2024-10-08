import React from 'react';
import { LabelProps } from '../..';
import { Label } from '../../index';
import { useStyletron } from '@epo/epods-react-components';

export default {
  title: 'Information/Label/Variants',
  component: Label,
  argTypes: {
    position: {
      table: { category: 'Theming and layout', disable: false },
      options: ['left', 'right'],
      description: 'Controls how to position the label.',
      control: { type: 'select', options: ['left', 'right'] },
      defaultValue: 'right',
    },
    labelText: {
      table: { category: 'Content' },
      description:
        'Content of the label. It will be displayed if (variant is not social-media) or (mediaIcon is empty empty). Otherwise mediaIcon will be displayed instead.',
      control: { type: 'text' },
      defaultValue: 'Label text',
    },
    variant: { table: { disable: true }, hide: true },
    mediaIcon: { table: { disable: true }, hide: true },
  },
  //   args: {
  //     story: 'prod',
  //   },
};

export const Promotional = ({ ...args }: LabelProps) => {
  const [css] = useStyletron();
  const { labelText = 'Text label', position = 'left' } = args;

  const divClassName = 'position-relative border border-light rounded force-square-width-based';
  const labelClassName = `position-absolute mt-m ${position === 'left' ? css({ left: '0' }) : css({ right: '0' })}`;
  const labelWidth = '300px';

  return (
    <div className={divClassName} style={{ width: labelWidth }}>
      <Label variant='promotional' labelText={labelText} position={position} className={labelClassName}>
        {labelText}
      </Label>
    </div>
  );
};
