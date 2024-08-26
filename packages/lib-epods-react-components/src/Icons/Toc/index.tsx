import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Toc'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 470v84h86v-84h-86zM810 726h86v-86h-86v86zM810 298v86h86v-86h-86zM128 298v86h598v-86h-598zM128 470v84h598v-84h-598zM128 640v86h598v-86h-598z"
        />
      </SvgIcon>
    );
  })
);

export const Toc = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Toc'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 470v84h86v-84h-86zM810 726h86v-86h-86v86zM810 298v86h86v-86h-86zM128 298v86h598v-86h-598zM128 470v84h598v-84h-598zM128 640v86h598v-86h-598z"
        />
      </SvgIcon>
    );
  })
);
