import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwapHoriz'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 640l-170-170v128h-300v84h300v128zM298 554v-128h300v-84h-300v-128l-170 170z"
        />
      </SvgIcon>
    );
  })
);

export const SwapHoriz = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwapHoriz'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 640l-170-170v128h-300v84h300v128zM298 554v-128h300v-84h-300v-128l-170 170z"
        />
      </SvgIcon>
    );
  })
);
