import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WrapText'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 554c94 0 170-76 170-170s-76-170-170-170h-86v-86l-128 128 128 128v-86h96c46 0 86 40 86 86s-40 86-86 86h-566v84h556zM854 810v-84h-684v84h684zM170 214v84h256v-84h-256z"
        />
      </SvgIcon>
    );
  })
);

export const WrapText = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WrapText'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 554c94 0 170-76 170-170s-76-170-170-170h-86v-86l-128 128 128 128v-86h96c46 0 86 40 86 86s-40 86-86 86h-566v84h556zM854 810v-84h-684v84h684zM170 214v84h256v-84h-256z"
        />
      </SvgIcon>
    );
  })
);
