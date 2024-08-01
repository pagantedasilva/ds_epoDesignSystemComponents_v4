import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Sort'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 470v84h512v-84h-512zM128 768h768v-86h-768v86zM128 256v86h256v-86h-256z"
        />
      </SvgIcon>
    );
  })
);

export const Sort = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Sort'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 470v84h512v-84h-512zM128 768h768v-86h-768v86zM128 256v86h256v-86h-256z"
        />
      </SvgIcon>
    );
  })
);
