import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallMissed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M836 726l60-60-384-384-298 298v-196h-86v342h342v-86h-196l238-238z"
        />
      </SvgIcon>
    );
  })
);

export const CallMissed = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CallMissed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M836 726l60-60-384-384-298 298v-196h-86v342h342v-86h-196l238-238z"
        />
      </SvgIcon>
    );
  })
);
