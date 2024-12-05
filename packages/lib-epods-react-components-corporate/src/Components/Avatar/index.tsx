import React from 'react';

import { Avatar as BaseAvatar } from '@epo/epods-react-components/lib/Components/Avatar';
import { AvatarProps } from './types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const Avatar = React.forwardRef((props: AvatarProps, ref) => {
  const { children, shape = 'circle', name, size = 'normal', icon = false, ...rest } = props;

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
  } else {
    baseSizeProp = size;
    iconSizeProp = size;
  }

  const backgroundColor = () => {
    if (icon) {
      return { backgroundColor: 'var(--epods--color-bg-tertiary)' };
    } else {
      return {};
    }
  };

  const IconAvatar = () => {
    return (
      <div className="d-flex align-items-center justify-content-center w-100 h-100 rounded-circle">
        <MIcon icon="person" size={iconSizeProp} color={'var(--epods--color-bg-secondary-active)'} />
      </div>
    );
  };

  return (
    <BaseAvatar
      {...rest}
      name={name}
      ref={ref}
      size={baseSizeProp}
      overrides={{
        Root: {
          ...(icon && { props: { 'aria-label': name || 'Avatar picture' } }),
          style: {
            ...(shape === 'square' && { borderRadius: '0' }),
            ...backgroundColor(),
          },
        },
        Avatar: {
          style: { ...(shape === 'square' && { borderRadius: '0' }) },
          ...(icon && { component: IconAvatar }),
        },
        Initials: {
          ...(icon && { component: () => <></> }),
        },
      }}
    />
  );
});
