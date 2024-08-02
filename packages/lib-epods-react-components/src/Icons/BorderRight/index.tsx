import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 640v86h84v-86h-84zM470 810v86h84v-86h-84zM470 470v84h84v-84h-84zM640 810v86h86v-86h-86zM640 128v86h86v-86h-86zM810 896h86v-768h-86v768zM640 470v84h86v-84h-86zM470 298v86h84v-86h-84zM128 640v86h86v-86h-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86zM470 128v86h84v-86h-84zM128 128v86h86v-86h-86zM298 470v84h86v-84h-86zM298 810v86h86v-86h-86zM128 810v86h86v-86h-86zM298 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const BorderRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 640v86h84v-86h-84zM470 810v86h84v-86h-84zM470 470v84h84v-84h-84zM640 810v86h86v-86h-86zM640 128v86h86v-86h-86zM810 896h86v-768h-86v768zM640 470v84h86v-84h-86zM470 298v86h84v-86h-84zM128 640v86h86v-86h-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86zM470 128v86h84v-86h-84zM128 128v86h86v-86h-86zM298 470v84h86v-84h-86zM298 810v86h86v-86h-86zM128 810v86h86v-86h-86zM298 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
