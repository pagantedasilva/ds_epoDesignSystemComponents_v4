import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dehaze'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 790h852v-86h-852v86zM86 576h852v-86h-852v86zM86 362h852v-84h-852v84z"
        />
      </SvgIcon>
    );
  })
);

export const Dehaze = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dehaze'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 790h852v-86h-852v86zM86 576h852v-86h-852v86zM86 362h852v-84h-852v84z"
        />
      </SvgIcon>
    );
  })
);
