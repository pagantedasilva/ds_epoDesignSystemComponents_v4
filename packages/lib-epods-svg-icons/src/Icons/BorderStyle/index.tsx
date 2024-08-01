import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderStyle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 640v86h86v-86h-86zM128 896h768v-86h-682v-682h-86v768zM810 470v84h86v-84h-86zM810 298v86h86v-86h-86zM470 128v86h84v-86h-84zM298 128v86h86v-86h-86zM810 128v86h86v-86h-86zM640 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const BorderStyle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderStyle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 640v86h86v-86h-86zM128 896h768v-86h-682v-682h-86v768zM810 470v84h86v-84h-86zM810 298v86h86v-86h-86zM470 128v86h84v-86h-84zM298 128v86h86v-86h-86zM810 128v86h86v-86h-86zM640 128v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
