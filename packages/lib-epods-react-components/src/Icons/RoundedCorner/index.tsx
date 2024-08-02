import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RoundedCorner'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 682v-212h-86v212c0 70-58 128-128 128h-212v86h212c118 0 214-96 214-214zM128 128v86h86v-86h-86zM298 128v86h86v-86h-86zM470 128v86h84v-86h-84zM298 810v86h86v-86h-86zM128 810v86h86v-86h-86zM128 640v86h86v-86h-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86zM810 298v86h86v-86h-86zM810 214h86v-86h-86v86z"
        />
      </SvgIcon>
    );
  })
);

export const RoundedCorner = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RoundedCorner'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 682v-212h-86v212c0 70-58 128-128 128h-212v86h212c118 0 214-96 214-214zM128 128v86h86v-86h-86zM298 128v86h86v-86h-86zM470 128v86h84v-86h-84zM298 810v86h86v-86h-86zM128 810v86h86v-86h-86zM128 640v86h86v-86h-86zM128 298v86h86v-86h-86zM128 470v84h86v-84h-86zM810 298v86h86v-86h-86zM810 214h86v-86h-86v86z"
        />
      </SvgIcon>
    );
  })
);
