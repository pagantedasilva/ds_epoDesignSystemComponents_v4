import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gradient'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 554v256h-596v-256h84v-84h86v-86h86v86h84v-86h86v86h86v84h84zM726 256v86h-86v-86h86zM554 256v86h-84v-86h84zM384 256v86h-86v-86h86zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596zM298 640h86v-86h-86v86zM640 640h86v-86h-86v86zM470 640h84v-86h86v-84h-86v84h-84v-84h-86v84h86v86zM726 470v-86h84v86h-84zM298 470h-84v-86h84v86z"
        />
      </SvgIcon>
    );
  })
);

export const Gradient = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gradient'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 554v256h-596v-256h84v-84h86v-86h86v86h84v-86h86v86h86v84h84zM726 256v86h-86v-86h86zM554 256v86h-84v-86h84zM384 256v86h-86v-86h86zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h596zM298 640h86v-86h-86v86zM640 640h86v-86h-86v86zM470 640h84v-86h86v-84h-86v84h-84v-84h-86v84h86v86zM726 470v-86h84v86h-84zM298 470h-84v-86h84v86z"
        />
      </SvgIcon>
    );
  })
);
