import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwapVert'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 896l170-170h-128v-300h-84v300h-128zM682 298h128l-170-170-170 170h128v300h84v-300z"
        />
      </SvgIcon>
    );
  })
);

export const SwapVert = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SwapVert'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 896l170-170h-128v-300h-84v300h-128zM682 298h128l-170-170-170 170h128v300h84v-300z"
        />
      </SvgIcon>
    );
  })
);
