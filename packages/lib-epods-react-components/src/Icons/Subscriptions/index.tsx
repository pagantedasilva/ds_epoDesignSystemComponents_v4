import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subscriptions'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 342l-256 138v-278zM938 512v-342c0-46-38-84-84-84h-684c-46 0-84 38-84 84v342c0 46 38 86 84 86h684c46 0 84-40 84-86zM768 938v-84h-512v84h512zM854 682h-684v86h684v-86z"
        />
      </SvgIcon>
    );
  })
);

export const Subscriptions = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subscriptions'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 342l-256 138v-278zM938 512v-342c0-46-38-84-84-84h-684c-46 0-84 38-84 84v342c0 46 38 86 84 86h684c46 0 84-40 84-86zM768 938v-84h-512v84h512zM854 682h-684v86h684v-86z"
        />
      </SvgIcon>
    );
  })
);
