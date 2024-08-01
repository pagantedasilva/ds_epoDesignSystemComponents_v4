import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlipToBack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 298v86h86v-86h-86zM640 810v86h86v-86h-86zM214 726v-512h512v-86h-512c-48 0-86 40-86 86v512h86zM810 298v86h86c0-46-40-86-86-86zM810 640v86h86v-86h-86zM810 470v84h86v-84h-86zM384 298c-48 0-86 40-86 86h86v-86zM554 896v-86h-84v86h84zM810 896c46 0 86-40 86-86h-86v86zM554 384v-86h-84v86h84zM384 896v-86h-86c0 46 38 86 86 86zM384 554v-84h-86v84h86zM384 726v-86h-86v86h86z"
        />
      </SvgIcon>
    );
  })
);

export const FlipToBack = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlipToBack'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 298v86h86v-86h-86zM640 810v86h86v-86h-86zM214 726v-512h512v-86h-512c-48 0-86 40-86 86v512h86zM810 298v86h86c0-46-40-86-86-86zM810 640v86h86v-86h-86zM810 470v84h86v-84h-86zM384 298c-48 0-86 40-86 86h86v-86zM554 896v-86h-84v86h84zM810 896c46 0 86-40 86-86h-86v86zM554 384v-86h-84v86h84zM384 896v-86h-86c0 46 38 86 86 86zM384 554v-84h-86v84h86zM384 726v-86h-86v86h86z"
        />
      </SvgIcon>
    );
  })
);
