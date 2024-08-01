import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Work'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 768v86h-172v-86h172zM854 768c48 0 84-38 84-86v-468c0-48-36-86-84-86h-684c-48 0-84 38-84 86v468c0 48 36 86 84 86h172v86c0 48 36 84 84 84h172c48 0 84-36 84-84v-86h172z"
        />
      </SvgIcon>
    );
  })
);

export const Work = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Work'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 768v86h-172v-86h172zM854 768c48 0 84-38 84-86v-468c0-48-36-86-84-86h-684c-48 0-84 38-84 86v468c0 48 36 86 84 86h172v86c0 48 36 84 84 84h172c48 0 84-36 84-84v-86h172z"
        />
      </SvgIcon>
    );
  })
);
