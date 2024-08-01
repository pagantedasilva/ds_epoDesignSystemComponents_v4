import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Radio'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 512v170h-684v-170h512v86h86v-86h86zM298 170c70 0 128 58 128 128s-58 128-128 128-128-58-128-128 58-128 128-128zM138 762l540 220 28-72-352-142h500c48 0 84-38 84-86v-512c0-46-36-84-84-84h-684c-48 0-84 38-84 84v512c0 36 20 68 52 80z"
        />
      </SvgIcon>
    );
  })
);

export const Radio = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Radio'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 512v170h-684v-170h512v86h86v-86h86zM298 170c70 0 128 58 128 128s-58 128-128 128-128-58-128-128 58-128 128-128zM138 762l540 220 28-72-352-142h500c48 0 84-38 84-86v-512c0-46-36-84-84-84h-684c-48 0-84 38-84 84v512c0 36 20 68 52 80z"
        />
      </SvgIcon>
    );
  })
);
