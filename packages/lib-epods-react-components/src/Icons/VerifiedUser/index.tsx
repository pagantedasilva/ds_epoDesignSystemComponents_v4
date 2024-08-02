import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerifiedUser'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 298l342 342-60 60-282-280-110 110-60-60zM512 982l384-172v-256c0-236-164-458-384-512-220 54-384 276-384 512v256z"
        />
      </SvgIcon>
    );
  })
);

export const VerifiedUser = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerifiedUser'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 298l342 342-60 60-282-280-110 110-60-60zM512 982l384-172v-256c0-236-164-458-384-512-220 54-384 276-384 512v256z"
        />
      </SvgIcon>
    );
  })
);
