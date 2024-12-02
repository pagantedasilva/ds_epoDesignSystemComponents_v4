import React from 'react';

import { Avatar as BaseAvatar } from '@epo/epods-react-components/lib/Components/Avatar';
import { AvatarProps } from './types';

export const Avatar = React.forwardRef((props: AvatarProps, ref) => {
  const { children, shape, name = '', size, icon, src, ...rest } = props;

  let baseSizeProp = 'default';

  if (size === 'small') {
    baseSizeProp = 'compact';
  } else if (size === 'normal') {
    baseSizeProp = 'default';
  } else if (size === 'large') {
    baseSizeProp = 'large';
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
            if (icon) {
              return <div className='d-flex align-items-center justify-content-center w-100 h-100' style={{
                borderRadius: '50%',
                backgroundColor: '#f0f0f0',
                fontSize: '0.8em',
                fontWeight: 'bold',
                color: '#666',
              }}>{icon}</div>;
            } else if (src) {
              return <img src={src} alt={name} style={{ width: '100%', height: '100%', borderRadius: '50%' }} />;
            }
          },
        },
      }}
    >
      {children}
    </BaseAvatar>
  );
});
