import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Train'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM554 598h214v170h-214v-170zM470 598v170h-214v-170h214zM320 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 938c188 0 342-20 342-170v-406c0-82-68-148-150-148l64-64v-22h-86l-84 86h-162l-84-86h-96v22l64 64c-82 0-150 66-150 148v406c0 150 172 170 342 170z"
        />
      </SvgIcon>
    );
  })
);

export const Train = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Train'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM554 598h214v170h-214v-170zM470 598v170h-214v-170h214zM320 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 938c188 0 342-20 342-170v-406c0-82-68-148-150-148l64-64v-22h-86l-84 86h-162l-84-86h-96v22l64 64c-82 0-150 66-150 148v406c0 150 172 170 342 170z"
        />
      </SvgIcon>
    );
  })
);
