import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BugReport'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 512v86h-172v-86h172zM598 342v84h-172v-84h172zM854 682v-84h-90c2-14 4-30 4-44v-42h86v-86h-86v-42c0-14-2-28-4-42h90v-86h-120c-44-76-128-128-222-128s-178 52-222 128h-120v86h90c-2 14-4 28-4 42v42h-86v86h86v42c0 14 2 30 4 44h-90v84h120c20 34 46 62 78 84l-70 70 60 60 94-92c20 4 40 6 60 6s40-2 60-6l94 92 60-60-70-70c32-22 58-50 78-84h120z"
        />
      </SvgIcon>
    );
  })
);

export const BugReport = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BugReport'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 512v86h-172v-86h172zM598 342v84h-172v-84h172zM854 682v-84h-90c2-14 4-30 4-44v-42h86v-86h-86v-42c0-14-2-28-4-42h90v-86h-120c-44-76-128-128-222-128s-178 52-222 128h-120v86h90c-2 14-4 28-4 42v42h-86v86h86v42c0 14 2 30 4 44h-90v84h120c20 34 46 62 78 84l-70 70 60 60 94-92c20 4 40 6 60 6s40-2 60-6l94 92 60-60-70-70c32-22 58-50 78-84h120z"
        />
      </SvgIcon>
    );
  })
);
