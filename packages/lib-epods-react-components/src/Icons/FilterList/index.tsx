import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterList'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 470v84h512v-84h-512zM128 768h768v-86h-768v86zM426 256v86h172v-86h-172z"
        />
      </SvgIcon>
    );
  })
);

export const FilterList = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterList'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 470v84h512v-84h-512zM128 768h768v-86h-768v86zM426 256v86h172v-86h-172z"
        />
      </SvgIcon>
    );
  })
);
