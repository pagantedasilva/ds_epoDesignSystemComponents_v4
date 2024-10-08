import React from 'react';
import { useStyletron } from '@epo/epods-react-components';
import { SocialMediaIcons } from '../SocialMediaIcons';
import * as meta from '../../meta-data.json';

export type LabelProps = {
  children?: React.ReactNode;
  variant?: 'regular' | 'promotional' | 'social-media';
  position?: 'left' | 'right';
  labelText?: string;
  mediaIcon?: 'Facebook' | 'Twitter' | 'LinkedIn' | 'Youtube' | 'TikTok' | 'Instagram';
} & React.ComponentPropsWithRef<'span'>;

export const Label = React.forwardRef<HTMLSpanElement, LabelProps>((props, ref) => {
  const { variant = 'regular', position = 'left', mediaIcon, labelText, children, className, ...rest } = props;

  const [useCss] = useStyletron();

  const LabelAlignmentBorderRadius = {
    left: '0px 4px 4px 0px',
    right: '4px 0px 0px 4px',
  };

  const LabelVariantsStyles = {
    regular: {
      color: 'var(--epods--color-corporate-neutral-white)',
      backgroundColor: 'var(--epods--color-bg-secondary-active)',
      paddingTop: '3px',
      paddingRight: '12px',
      paddingBottom: '5px',
      paddingLeft: '12px',
      fontSize: '12px',
      lineHeight: '18px',
      fontWeight: 'regular',
      maxHeight: '24px',
    },
    promotional: {
      color: 'var(--epods--color-corporate-neutral-white)',
      backgroundColor: 'var(--epods--color-bg-primary-active)',
      paddingTop: '4px',
      paddingRight: '16px',
      paddingBottom: '5px',
      paddingLeft: '16px',
      fontSize: '14px',
      lineHeight: '22px',
      fontWeight: 'regular',
      maxHeight: '28px',
    },
    'social-media': {
      color: 'var(--epods--color-corporate-white)',
      backgroundColor: 'yellow',
      width: '32px',
      height: '32px',
      fontSize: '32px',
    },
  };

  const appliedStyles = variant !== 'social-media' ? LabelVariantsStyles[variant] : {};

  return (
    <span
      ref={ref}
      className={`${className} ${useCss({ ...appliedStyles, borderRadius: LabelAlignmentBorderRadius[position] })}`}
      {...rest}
      data-epo={`epo-label-${meta.version}`} {...{ part: `epo-label-${meta.version}` }}
    >
      {variant === 'social-media' && mediaIcon ? <SocialMediaIcons variant={mediaIcon} /> : labelText || children}
    </span>
  );
});
