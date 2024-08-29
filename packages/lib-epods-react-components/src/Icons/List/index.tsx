import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'List'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 726h598v-86h-598v86zM298 298v86h598v-86h-598zM298 470v84h598v-84h-598zM128 640v86h86v-86h-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86z"
        />
      </SvgIcon>
    );
  })
);

export const List = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'List'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 726h598v-86h-598v86zM298 298v86h598v-86h-598zM298 470v84h598v-84h-598zM128 640v86h86v-86h-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86z"
        />
      </SvgIcon>
    );
  })
);
