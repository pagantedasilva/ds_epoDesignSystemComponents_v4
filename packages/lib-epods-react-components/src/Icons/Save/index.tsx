import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Save'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640v170h-426v-170h426zM512 214c70 0 128 58 128 128s-58 128-128 128-128-58-128-128 58-128 128-128zM726 896l170-170v-512c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h512z"
        />
      </SvgIcon>
    );
  })
);

export const Save = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Save'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640v170h-426v-170h426zM512 214c70 0 128 58 128 128s-58 128-128 128-128-58-128-128 58-128 128-128zM726 896l170-170v-512c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h512z"
        />
      </SvgIcon>
    );
  })
);
