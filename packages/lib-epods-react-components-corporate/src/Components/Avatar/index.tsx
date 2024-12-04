import React from 'react';

import { Avatar as BaseAvatar } from '@epo/epods-react-components/lib/Components/Avatar';
import { AvatarProps } from './types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const Avatar = React.forwardRef((props: AvatarProps, ref) => {
  const { children, shape = 'circle', name, size, icon = false, src, ...rest } = props;

  let baseSizeProp = 'default';
  let iconSizeProp = 'medium';

  if (size === 'small') {
    baseSizeProp = 'mini';
    iconSizeProp = 'var(--epods--avatar-min-icon-size)';
  } else if (size === 'normal') {
    baseSizeProp = 'default';
    iconSizeProp = 'var(--epods--avatar-default-icon-size)';
  } else if (size === 'large') {
    baseSizeProp = 'large';
    iconSizeProp = 'var(--epods--avatar-large-icon-size)';
  }

  const backgroundColor = () => {
    if (src) {
      return { backgroundColor: 'transparent' };
    } else if (icon) {
      return { backgroundColor: 'var(--epods--color-bg-tertiary)' };
    } else {
      return {};
    }
  };

  return (
    <BaseAvatar
      {...rest}
      name={name}
      ref={ref}
      size={baseSizeProp}
      overrides={{
        Root: {
          ...((src || icon) && { props: { 'aria-label': name || 'Avatar picture' } }),
          style: {
            ...(shape === 'square' && { borderRadius: '0' }),
            ...backgroundColor(),
          },
        },
        Avatar: {
          style: { ...(shape === 'square' && { borderRadius: '0' }) },
          component: () => {
            if (icon && icon === true) {
              return (
                <div className="d-flex align-items-center justify-content-center w-100 h-100 rounded-circle">
                  <MIcon icon="person" size={iconSizeProp} color={'var(--epods--color-bg-secondary-active)'} />
                </div>
              );
            } else if (src) {
              return <img src={src} aria-label={name || 'Avatar picture'} className="w-100 h-100 rounded-circle" />;
            }
          },
        },
        Initials: {
          ...((src || icon) && { component: () => <></> }),
        },
      }}
    />
  );
});
