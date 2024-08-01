import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Power'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M684 726c42 0 84-44 84-86v-234l-150-150v-128h-212v128l-150 150v234c0 42 42 86 84 86h2v170h84v-170h172v170h84z"
        />
      </SvgIcon>
    );
  })
);

export const Power = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Power'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M684 726c42 0 84-44 84-86v-234l-150-150v-128h-212v128l-150 150v234c0 42 42 86 84 86h2v170h84v-170h172v170h84z"
        />
      </SvgIcon>
    );
  })
);
