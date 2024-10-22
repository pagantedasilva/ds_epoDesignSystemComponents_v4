import React from 'react';
import { iconsMap } from './icons';
import { SocialMediaIconsProps } from './types';
import * as meta from '../../meta-data.json';

export const SocialMediaIcons = React.forwardRef<HTMLSpanElement, SocialMediaIconsProps>((props, ref) => {
  const { variant = 'Facebook', ...rest } = props;
  const IconComponent = iconsMap[variant];

  return (
    <span
      ref={ref}
      style={{ display: 'inline-block', width: '100%', height: '100%' }}
      data-epo={`epo-socialmediaicons-${meta.version}`}
      {...{ part: `epo-socialmediaicons-${meta.version}` }}
      {...rest}
    >
      <IconComponent />
    </span>
  );
});
