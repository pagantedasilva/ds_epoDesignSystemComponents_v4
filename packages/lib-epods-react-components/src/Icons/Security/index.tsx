import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Security'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 982l384-172v-256c0-236-164-458-384-512-220 54-384 276-384 512v256zM512 512v-382c158 50 276 206 298 382h-298zM512 512v376l-298-132v-244h298z"
        />
      </SvgIcon>
    );
  })
);

export const Security = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Security'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 982l384-172v-256c0-236-164-458-384-512-220 54-384 276-384 512v256zM512 512v-382c158 50 276 206 298 382h-298zM512 512v376l-298-132v-244h298z"
        />
      </SvgIcon>
    );
  })
);
