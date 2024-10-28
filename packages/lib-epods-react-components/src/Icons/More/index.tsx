import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'More'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM598 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM384 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-636c-30 0-56 16-72 38l-230 346 230 346c16 22 38 38 68 38h640z"
        />
      </SvgIcon>
    );
  })
);

export const More = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'More'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM598 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM384 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-636c-30 0-56 16-72 38l-230 346 230 346c16 22 38 38 68 38h640z"
        />
      </SvgIcon>
    );
  })
);
