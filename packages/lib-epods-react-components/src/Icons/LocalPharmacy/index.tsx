import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalPharmacy'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 426v86h-128v128h-84v-128h-128v-86h128v-128h84v128h128zM896 810v-84l-86-256 86-256v-86h-768v86l86 256-86 256v84h542l62 172 100-38-48-134h112z"
        />
      </SvgIcon>
    );
  })
);

export const LocalPharmacy = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalPharmacy'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 426v86h-128v128h-84v-128h-128v-86h128v-128h84v128h128zM896 810v-84l-86-256 86-256v-86h-768v86l86 256-86 256v84h542l62 172 100-38-48-134h112z"
        />
      </SvgIcon>
    );
  })
);
