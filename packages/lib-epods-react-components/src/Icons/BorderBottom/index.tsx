import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderBottom'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 384v-86h-86v86h86zM128 128v86h768v-86h-768zM214 554v-84h-86v84h86zM810 640v86h86v-86h-86zM810 896h86v-86h-86v86zM214 726v-86h-86v86h86zM810 298v86h86v-86h-86zM810 470v84h86v-84h-86zM726 896v-86h-86v86h86zM554 896v-86h-84v86h84zM726 554v-84h-86v84h86zM554 726v-86h-84v86h84zM214 896v-86h-86v86h86zM554 554v-84h-84v84h84zM384 896v-86h-86v86h86zM554 384v-86h-84v86h84zM384 554v-84h-86v84h86z"
        />
      </SvgIcon>
    );
  })
);

export const BorderBottom = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BorderBottom'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 384v-86h-86v86h86zM128 128v86h768v-86h-768zM214 554v-84h-86v84h86zM810 640v86h86v-86h-86zM810 896h86v-86h-86v86zM214 726v-86h-86v86h86zM810 298v86h86v-86h-86zM810 470v84h86v-84h-86zM726 896v-86h-86v86h86zM554 896v-86h-84v86h84zM726 554v-84h-86v84h86zM554 726v-86h-84v86h84zM214 896v-86h-86v86h86zM554 554v-84h-84v84h84zM384 896v-86h-86v86h86zM554 384v-86h-84v86h84zM384 554v-84h-86v84h86z"
        />
      </SvgIcon>
    );
  })
);
