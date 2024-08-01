import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TextFields'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M918 640v-128h-128v-298h-128v298h-128v128h384zM106 854h556v-128h-214v-512h-128v512h-214v128z"
        />
      </SvgIcon>
    );
  })
);

export const TextFields = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TextFields'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M918 640v-128h-128v-298h-128v298h-128v128h384zM106 854h556v-128h-214v-512h-128v512h-214v128z"
        />
      </SvgIcon>
    );
  })
);
