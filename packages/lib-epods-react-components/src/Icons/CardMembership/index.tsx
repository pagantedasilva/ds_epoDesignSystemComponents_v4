import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CardMembership'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 598v256h-684v-256h684zM854 384v86h-684v-86h684zM854 938c48 0 84-36 84-84v-470c0-48-36-86-84-86h-172v-212l-170 84-170-84v212h-172c-48 0-84 38-84 86v470c0 48 36 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);

export const CardMembership = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CardMembership'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 598v256h-684v-256h684zM854 384v86h-684v-86h684zM854 938c48 0 84-36 84-84v-470c0-48-36-86-84-86h-172v-212l-170 84-170-84v212h-172c-48 0-84 38-84 86v470c0 48 36 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);
