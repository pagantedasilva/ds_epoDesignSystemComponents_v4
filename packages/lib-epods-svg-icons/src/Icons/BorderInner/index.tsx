import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderInner'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v86h86v-86h-86zM810 128v86h86v-86h-86zM554 896v-342h342v-84h-342v-342h-84v342h-342v84h342v342h84zM640 128v86h86v-86h-86zM810 896h86v-86h-86v86zM810 640v86h86v-86h-86zM726 896v-86h-86v86h86zM214 896v-86h-86v86h86zM384 896v-86h-86v86h86zM128 298v86h86v-86h-86zM214 726v-86h-86v86h86zM298 128v86h86v-86h-86zM128 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const BorderInner = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderInner'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v86h86v-86h-86zM810 128v86h86v-86h-86zM554 896v-342h342v-84h-342v-342h-84v342h-342v84h342v342h84zM640 128v86h86v-86h-86zM810 896h86v-86h-86v86zM810 640v86h86v-86h-86zM726 896v-86h-86v86h86zM214 896v-86h-86v86h86zM384 896v-86h-86v86h86zM128 298v86h86v-86h-86zM214 726v-86h-86v86h86zM298 128v86h86v-86h-86zM128 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
