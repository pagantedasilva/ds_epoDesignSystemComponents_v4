import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertComment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682v86h-512v-86h512zM768 554v86h-512v-86h512zM768 426v86h-512v-86h512zM854 938c46 0 84-38 84-84v-768l-170 170h-598c-46 0-84 40-84 86v512c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);

export const InsertComment = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertComment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682v86h-512v-86h512zM768 554v86h-512v-86h512zM768 426v86h-512v-86h512zM854 938c46 0 84-38 84-84v-768l-170 170h-598c-46 0-84 40-84 86v512c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);
