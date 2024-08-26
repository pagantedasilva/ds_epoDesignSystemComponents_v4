import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DiscFull'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 426c46 0 86 40 86 86s-40 86-86 86-84-40-84-86 38-86 84-86zM426 854c188 0 342-154 342-342s-154-342-342-342-340 154-340 342 152 342 340 342zM854 726h84v-214h-84v214zM854 342v84h84v-84h-84z"
        />
      </SvgIcon>
    );
  })
);

export const DiscFull = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DiscFull'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 426c46 0 86 40 86 86s-40 86-86 86-84-40-84-86 38-86 84-86zM426 854c188 0 342-154 342-342s-154-342-342-342-340 154-340 342 152 342 340 342zM854 726h84v-214h-84v214zM854 342v84h84v-84h-84z"
        />
      </SvgIcon>
    );
  })
);
