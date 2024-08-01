import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountBalance'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490 982l406-214v-86h-810v86zM682 598h128v-300h-128v300zM86 86v128h810v-128h-810zM426 598h128v-300h-128v300zM170 598h128v-300h-128v300z"
        />
      </SvgIcon>
    );
  })
);

export const AccountBalance = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountBalance'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490 982l406-214v-86h-810v86zM682 598h128v-300h-128v300zM86 86v128h810v-128h-810zM426 598h128v-300h-128v300zM170 598h128v-300h-128v300z"
        />
      </SvgIcon>
    );
  })
);
