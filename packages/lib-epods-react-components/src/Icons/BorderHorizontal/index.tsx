import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 128v86h86v-86h-86zM640 128v86h86v-86h-86zM470 298v86h84v-86h-84zM810 640v86h86v-86h-86zM810 896h86v-86h-86v86zM128 470v84h768v-84h-768zM470 128v86h84v-86h-84zM810 298v86h86v-86h-86zM554 896v-86h-84v86h84zM554 726v-86h-84v86h84zM726 896v-86h-86v86h86zM384 896v-86h-86v86h86zM214 896v-86h-86v86h86zM298 128v86h86v-86h-86zM128 298v86h86v-86h-86zM214 726v-86h-86v86h86zM128 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const BorderHorizontal = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 128v86h86v-86h-86zM640 128v86h86v-86h-86zM470 298v86h84v-86h-84zM810 640v86h86v-86h-86zM810 896h86v-86h-86v86zM128 470v84h768v-84h-768zM470 128v86h84v-86h-84zM810 298v86h86v-86h-86zM554 896v-86h-84v86h84zM554 726v-86h-84v86h84zM726 896v-86h-86v86h86zM384 896v-86h-86v86h86zM214 896v-86h-86v86h86zM298 128v86h86v-86h-86zM128 298v86h86v-86h-86zM214 726v-86h-86v86h86zM128 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
