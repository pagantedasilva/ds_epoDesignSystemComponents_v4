import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HelpOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768c94 0 170-76 170-170 0-106-128-118-128-214h-84c0 138 128 128 128 214 0 46-40 84-86 84s-86-38-86-84h-84c0 94 76 170 170 170zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM470 256v86h84v-86h-84z"
        />
      </SvgIcon>
    );
  })
);

export const HelpOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HelpOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768c94 0 170-76 170-170 0-106-128-118-128-214h-84c0 138 128 128 128 214 0 46-40 84-86 84s-86-38-86-84h-84c0 94 76 170 170 170zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM470 256v86h84v-86h-84z"
        />
      </SvgIcon>
    );
  })
);
