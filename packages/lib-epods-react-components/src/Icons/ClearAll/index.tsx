import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ClearAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 726h598v-86h-598v86zM128 298v86h598v-86h-598zM214 470v84h596v-84h-596z"
        />
      </SvgIcon>
    );
  })
);

export const ClearAll = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ClearAll'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 726h598v-86h-598v86zM128 298v86h598v-86h-598zM214 470v84h596v-84h-596z"
        />
      </SvgIcon>
    );
  })
);
