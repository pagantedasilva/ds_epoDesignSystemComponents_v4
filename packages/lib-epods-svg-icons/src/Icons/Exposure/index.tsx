import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Exposure'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 170v684l-684-684h684zM214 810v-84h256v84h-256zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684zM640 298h-86v86h86v86h86v-86h84v-86h-84v-84h-86v84z"
        />
      </SvgIcon>
    );
  })
);

export const Exposure = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Exposure'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 170v684l-684-684h684zM214 810v-84h256v84h-256zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684zM640 298h-86v86h86v86h86v-86h84v-86h-84v-84h-86v84z"
        />
      </SvgIcon>
    );
  })
);
