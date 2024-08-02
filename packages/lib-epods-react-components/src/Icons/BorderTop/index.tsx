import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderTop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 470v84h86v-84h-86zM810 128v86h86v-86h-86zM470 640v86h84v-86h-84zM640 128v86h86v-86h-86zM810 298v86h86v-86h-86zM128 896h768v-86h-768v86zM810 470v84h86v-84h-86zM810 640v86h86v-86h-86zM470 298v86h84v-86h-84zM128 640v86h86v-86h-86zM128 470v84h86v-84h-86zM128 128v86h86v-86h-86zM128 298v86h86v-86h-86zM470 128v86h84v-86h-84zM470 470v84h84v-84h-84zM298 470v84h86v-84h-86zM298 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const BorderTop = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderTop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 470v84h86v-84h-86zM810 128v86h86v-86h-86zM470 640v86h84v-86h-84zM640 128v86h86v-86h-86zM810 298v86h86v-86h-86zM128 896h768v-86h-768v86zM810 470v84h86v-84h-86zM810 640v86h86v-86h-86zM470 298v86h84v-86h-84zM128 640v86h86v-86h-86zM128 470v84h86v-84h-86zM128 128v86h86v-86h-86zM128 298v86h86v-86h-86zM470 128v86h84v-86h-84zM470 470v84h84v-84h-84zM298 470v84h86v-84h-86zM298 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
