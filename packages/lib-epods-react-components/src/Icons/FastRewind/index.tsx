import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FastRewind'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490 512l364 256v-512zM470 256l-364 256 364 256v-512z"
        />
      </SvgIcon>
    );
  })
);

export const FastRewind = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FastRewind'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490 512l364 256v-512zM470 256l-364 256 364 256v-512z"
        />
      </SvgIcon>
    );
  })
);
