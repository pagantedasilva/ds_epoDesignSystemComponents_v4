import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EventSeat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 470h-428v340c0 46 40 86 86 86h256c46 0 86-40 86-86v-340zM86 598h128v-128h-128v128zM810 598h128v-128h-128v128zM170 128v256h684v-256h-128v128h-428v-128h-128z"
        />
      </SvgIcon>
    );
  })
);

export const EventSeat = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EventSeat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 470h-428v340c0 46 40 86 86 86h256c46 0 86-40 86-86v-340zM86 598h128v-128h-128v128zM810 598h128v-128h-128v128zM170 128v256h684v-256h-128v128h-428v-128h-128z"
        />
      </SvgIcon>
    );
  })
);
