import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CardTravel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 426v256h-128v-84h-86v84h-256v-84h-86v84h-128v-256h684zM854 214v84h-684v-84h684zM384 854v-86h256v86h-256zM854 768c48 0 84-38 84-86v-468c0-48-36-86-84-86h-684c-48 0-84 38-84 86v468c0 48 36 86 84 86h128v86c0 48 38 84 86 84h256c48 0 86-36 86-84v-86h128z"
        />
      </SvgIcon>
    );
  })
);

export const CardTravel = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CardTravel'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 426v256h-128v-84h-86v84h-256v-84h-86v84h-128v-256h684zM854 214v84h-684v-84h684zM384 854v-86h256v86h-256zM854 768c48 0 84-38 84-86v-468c0-48-36-86-84-86h-684c-48 0-84 38-84 86v468c0 48 36 86 84 86h128v86c0 48 38 84 86 84h256c48 0 86-36 86-84v-86h128z"
        />
      </SvgIcon>
    );
  })
);
