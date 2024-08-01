import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Audiotrack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896h298v-128h-170v-470h-2c-10-96-92-170-190-170-106 0-192 86-192 192s86 192 192 192c22 0 44-4 64-12v396z"
        />
      </SvgIcon>
    );
  })
);

export const Audiotrack = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Audiotrack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896h298v-128h-170v-470h-2c-10-96-92-170-190-170-106 0-192 86-192 192s86 192 192 192c22 0 44-4 64-12v396z"
        />
      </SvgIcon>
    );
  })
);
