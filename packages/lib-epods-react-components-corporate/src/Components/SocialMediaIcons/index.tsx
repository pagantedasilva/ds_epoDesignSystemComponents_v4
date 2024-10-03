import React from 'react';
import { iconsMap } from './icons';
import { SocialMediaIconsProps } from './types';

export const SocialMediaIcons = React.forwardRef<HTMLSpanElement, SocialMediaIconsProps>((props, ref) => {
  const { variant = 'Facebook', ...rest } = props;
  const IconComponent = iconsMap[variant];

  return (
    <span ref={ref} {...rest} style={{ display: 'inline-block', width: '100%', height: '100%' }}>
      <IconComponent />
    </span>
  );
});
