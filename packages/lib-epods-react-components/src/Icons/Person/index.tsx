import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Person'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 426c114 0 342-56 342-170v-86h-684v86c0 114 228 170 342 170zM512 512c-94 0-170 76-170 170s76 172 170 172 170-78 170-172-76-170-170-170z"
        />
      </SvgIcon>
    );
  })
);

export const Person = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Person'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 426c114 0 342-56 342-170v-86h-684v86c0 114 228 170 342 170zM512 512c-94 0-170 76-170 170s76 172 170 172 170-78 170-172-76-170-170-170z"
        />
      </SvgIcon>
    );
  })
);
