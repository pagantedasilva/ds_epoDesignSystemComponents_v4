import React from 'react';

import { Avatar as BaseAvatar } from '@epo/epods-react-components/lib/Components/Avatar';
import { AvatarProps } from './types';

export const Avatar = React.forwardRef((props: AvatarProps, ref) => {
  const { children, shape, name = "", ...rest } = props;

  return (
    <BaseAvatar
      {...rest}
      name={name}
      ref={ref}
      overrides={{
        Root: { style: { ...(shape === 'square' && { borderRadius: '0px' }) } },
        Avatar: { style: { ...(shape === 'square' && { borderRadius: '0px' }) } },
      }}
    >
      {children}
    </BaseAvatar>
  );
});
