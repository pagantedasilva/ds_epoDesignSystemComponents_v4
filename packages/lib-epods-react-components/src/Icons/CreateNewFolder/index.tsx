import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CreateNewFolder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 426v86h-128v128h-84v-128h-128v-86h128v-128h84v128h128zM854 768c48 0 84-38 84-86v-426c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);

export const CreateNewFolder = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CreateNewFolder'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 426v86h-128v128h-84v-128h-128v-86h128v-128h84v128h128zM854 768c48 0 84-38 84-86v-426c0-48-36-86-84-86h-684c-48 0-84 38-84 86v512c0 48 36 86 84 86h256l86-86h342z"
        />
      </SvgIcon>
    );
  })
);
