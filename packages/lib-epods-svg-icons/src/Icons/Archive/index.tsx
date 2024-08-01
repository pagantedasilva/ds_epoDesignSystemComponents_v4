import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Archive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M218 810h588l-40 44h-512zM512 278l234 234h-148v86h-172v-86h-148zM876 800c12-14 20-34 20-54v-532c0-46-40-86-86-86h-596c-46 0-86 40-86 86v532c0 20 8 40 20 54l58 72c12 14 30 24 50 24h512c20 0 38-10 50-24z"
        />
      </SvgIcon>
    );
  })
);

export const Archive = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Archive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M218 810h588l-40 44h-512zM512 278l234 234h-148v86h-172v-86h-148zM876 800c12-14 20-34 20-54v-532c0-46-40-86-86-86h-596c-46 0-86 40-86 86v532c0 20 8 40 20 54l58 72c12 14 30 24 50 24h512c20 0 38-10 50-24z"
        />
      </SvgIcon>
    );
  })
);
