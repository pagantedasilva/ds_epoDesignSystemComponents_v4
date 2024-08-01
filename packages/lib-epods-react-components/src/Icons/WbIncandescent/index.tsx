import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WbIncandescent'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M736 250l60 58 76-76-60-60zM854 576h128v-86h-128v86zM640 754c76-44 128-126 128-220 0-142-114-256-256-256s-256 114-256 256c0 94 52 176 128 220v206h256v-206zM170 576v-86h-128v86h128zM470 66v126h84v-126h-84zM152 232l76 78 60-60-76-78z"
        />
      </SvgIcon>
    );
  })
);

export const WbIncandescent = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WbIncandescent'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M736 250l60 58 76-76-60-60zM854 576h128v-86h-128v86zM640 754c76-44 128-126 128-220 0-142-114-256-256-256s-256 114-256 256c0 94 52 176 128 220v206h256v-206zM170 576v-86h-128v86h128zM470 66v126h84v-126h-84zM152 232l76 78 60-60-76-78z"
        />
      </SvgIcon>
    );
  })
);
