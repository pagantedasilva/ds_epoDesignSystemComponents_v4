import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Transform'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 682v86h256c46 0 86-40 86-86v-256h-86v256h-256zM938 256h-170v-86h86l-128-128-128 128h84v86h-340c-46 0-86 40-86 86v340h-170v86h170v86h-86l128 128 128-128h-84v-512h596v-86z"
        />
      </SvgIcon>
    );
  })
);

export const Transform = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Transform'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 682v86h256c46 0 86-40 86-86v-256h-86v256h-256zM938 256h-170v-86h86l-128-128-128 128h84v86h-340c-46 0-86 40-86 86v340h-170v86h170v86h-86l128 128 128-128h-84v-512h596v-86z"
        />
      </SvgIcon>
    );
  })
);
