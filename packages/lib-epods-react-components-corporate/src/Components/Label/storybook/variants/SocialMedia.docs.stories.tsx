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
      position: {
        table: { category: 'Theming and layout', disable: false },
        options: ['left', 'right'],
        description: 'Controls how to position the label.',
        control: { type: 'select', options: ['left', 'right'] },
        defaultValue: 'right',
      },
      variant: { table: { disable: true }, hide: true },
      labelText: { table: { disable: true }, hide: true },
      story: { table: { disable: true }, hide: true },
  },
  args: {
    story: 'prod',
  },
};

// export const SocialMedia = ({ ...args }: LabelProps) => {
//   const [css] = useStyletron();

//   const { mediaIcon='Facebook', position = 'left' } = args;
//   const divClassName = 'position-relative border border-light rounded force-square-width-based';
//   const labelClassName = `position-absolute mt-m ${position === 'left' ? css({ left: '0' }) : css({ right: '0' })}`;
//   const labelWidth = '32px';

//   return (
//     <div className={divClassName} style={{ width: labelWidth }}>
//       <Label variant='social-media' position={position} className={labelClassName}/>
//     </div>
//   );
// };

export const SocialMedia = ({ ...args }: LabelProps) => {
  const [css] = useStyletron();
  const { position = 'left' } = args;

  const divClassName = 'position-relative border border-light rounded force-square-width-based';
  const labelClassName = `position-absolute mt-m ${position === 'left' ? css({ left: '0' }) : css({ right: '0' })}`;
  const labelWidth = '300px';

  return (
    <div className={divClassName} style={{ width: labelWidth }}>
      <Label variant='social-media' mediaIcon={args.mediaIcon} position={position} className={labelClassName} />
    </div>
  );
};
