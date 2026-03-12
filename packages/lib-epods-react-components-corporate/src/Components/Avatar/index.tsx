import React from 'react';

import { Avatar as BaseAvatar } from '@epo/epods-react-components/lib/Components/Avatar';
import { AvatarProps } from './types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const Avatar = React.forwardRef((props: AvatarProps, ref) => {
  const { children, shape = 'circle', name, size = 'medium', icon = false, ...rest } = props;

  const sizeMapping = {
    small: {
      baseSize: 'mini',
      iconSize: 'var(--epods--avatar-min-icon-size)',
    },
    medium: {
      baseSize: 'default',
      iconSize: 'var(--epods--avatar-default-icon-size)',
    },
    large: {
      baseSize: 'large',
      iconSize: 'var(--epods--avatar-large-icon-size)',
    },
  };

  const { baseSize, iconSize } = sizeMapping[size] || { baseSize: size, iconSize: size };

  const backgroundColor = icon ? { backgroundColor: 'var(--epods--color-bg-tertiary)' } : {};
  const borderRadiusStyle = shape === 'square' ? { borderRadius: '0' } : {};

  const IconAvatar = () => {
    return (
      <div className="d-flex align-items-center justify-content-center w-100 h-100 rounded-circle">
        <MIcon icon="person" size={iconSize} color={'var(--epods--color-bg-secondary-active)'} />
      </div>
    );
  };

  return (
    <BaseAvatar
      {...rest}
      name={name}
      ref={ref}
      size={baseSize}
      overrides={{
        Root: {
          ...(icon && { props: { 'aria-label': name || 'Avatar picture' } }),
          style: {
            ...borderRadiusStyle,
            ...backgroundColor,
          },
        },
        Avatar: {
          style: { ...borderRadiusStyle },
          ...(icon && { component: IconAvatar }),
        },
        Initials: {
          ...(icon && { component: () => <></> }),
        },
      }}
    />
  );
});
