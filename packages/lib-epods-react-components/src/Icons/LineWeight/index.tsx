import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LineWeight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 854h768v-172h-768v172zM128 470v128h768v-128h-768zM128 170v44h768v-44h-768zM128 298v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);

export const LineWeight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LineWeight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 854h768v-172h-768v172zM128 470v128h768v-128h-768zM128 170v44h768v-44h-768zM128 298v86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);
