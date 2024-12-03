import React from 'react';

import { Avatar as BaseAvatar } from '@epo/epods-react-components/lib/Components/Avatar';
import { AvatarProps } from './types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const Avatar = React.forwardRef((props: AvatarProps, ref) => {
  const { children, shape, name = 'Florinel Maierean', size, icon=false, src, ...rest } = props;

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

  return (
    <BaseAvatar
      {...rest}
      name={name}
      ref={ref}
      size={baseSizeProp}
      overrides={{
        Root: { style: { ...(shape === 'circle' && { borderRadius: '50%' }) } },
        Avatar: {
          style: { ...(shape === 'circle' && { borderRadius: '50%' }) },
          component: () => {
            if (icon && icon === true) {
              return (
                <div
                  className="d-flex align-items-center justify-content-center w-100 h-100 rounded-circle"
                  style={{
                    backgroundColor: 'var(--epods--color-bg-tertiary)',
                  }}
                >
                  {<MIcon icon="person" size={iconSizeProp} color={'var(--epods--color-bg-secondary-active)'} />}
                </div>
              );
            } else if (src) {
              return <img src={src} alt={name} className='w-100 h-100 rounded-circle' />;
            } 
          },
        },
        Initials: {
          ...(src || icon) && {component: () => <></>}
        }
      }}
    />
  );
});
