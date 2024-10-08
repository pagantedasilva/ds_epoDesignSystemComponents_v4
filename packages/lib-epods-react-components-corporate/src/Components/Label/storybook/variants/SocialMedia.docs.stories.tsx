import React from 'react';
import { Label } from '../../index';
import { LabelProps } from '../..';
import { argTypes } from '../config/argTypes';
import { useStyletron } from '@epo/epods-react-components';

export default {
  title: 'Information/Label/Variants',
  component: Label,
  argTypes: {
      mediaIcon: {
        table: { category: 'Theming and layout' },
        options: ['Facebook', 'Twitter', 'LinkedIn', 'Youtube', 'TikTok', 'Instagram'],
        description:
          'Icon to use for social-media variant. It will be displayed if (variant == social-media) and (mediaIcon is not empty). Otherwise labelText will be displayed instead.',
        control: { type: 'select', options: ['Facebook', 'Twitter', 'LinkedIn', 'Youtube', 'TikTok', 'Instagram'] },
        defaultValue: 'Facebook',
      },
      variant: { table: { disable: true }, hide: true },
      position: { table: { disable: true }, hide: true },
      labelText: { table: { disable: true }, hide: true },
      story: { table: { disable: true }, hide: true },
  },
  args: {
    story: 'prod',
  },
};

export const SocialMedia = ({ ...args }: LabelProps) => {
  const { mediaIcon='Facebook' } = args;


  const labelWidth = '32px';

  return (
    <div
      style={{ width: labelWidth }}
    >
      <Label variant='social-media' mediaIcon={mediaIcon} >
        {mediaIcon}
      </Label>
    </div>
  );
};
