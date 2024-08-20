import React from 'react';

import { Avatar as BaseAvatar } from '@epo/epods-react-components/lib/Components/Avatar';
import { AvatarProps } from './types';

export const Avatar = React.forwardRef((props: AvatarProps, ref) => {
  const { children, ...rest } = props;

  return (
    <BaseAvatar {...rest} ref={ref}>
      {children}
    </BaseAvatar>
  );
});
