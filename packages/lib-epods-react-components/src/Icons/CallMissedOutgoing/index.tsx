import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallMissedOutgoing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 666l60 60 324-324 238 238h-196v86h342v-342h-86v196l-298-298z"
        />
      </SvgIcon>
    );
  })
);

export const CallMissedOutgoing = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallMissedOutgoing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 666l60 60 324-324 238 238h-196v86h342v-342h-86v196l-298-298z"
        />
      </SvgIcon>
    );
  })
);
