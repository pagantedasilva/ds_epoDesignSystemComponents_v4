import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwapCalls'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854l170-172h-128v-298c0-94-76-170-170-170s-170 76-170 170v298c0 46-40 86-86 86s-86-40-86-86v-298h128l-170-170-170 170h128v298c0 94 76 172 170 172s170-78 170-172v-298c0-46 40-86 86-86s86 40 86 86v298h-128z"
        />
      </SvgIcon>
    );
  })
);

export const SwapCalls = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwapCalls'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854l170-172h-128v-298c0-94-76-170-170-170s-170 76-170 170v298c0 46-40 86-86 86s-86-40-86-86v-298h128l-170-170-170 170h128v298c0 94 76 172 170 172s170-78 170-172v-298c0-46 40-86 86-86s86 40 86 86v298h-128z"
        />
      </SvgIcon>
    );
  })
);
