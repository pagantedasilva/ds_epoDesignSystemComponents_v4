import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewCompact'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 810h810v-256h-810v256zM426 214v298h512v-298h-512zM128 214v298h256v-298h-256z"
        />
      </SvgIcon>
    );
  })
);

export const ViewCompact = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewCompact'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 810h810v-256h-810v256zM426 214v298h512v-298h-512zM128 214v298h256v-298h-256z"
        />
      </SvgIcon>
    );
  })
);
