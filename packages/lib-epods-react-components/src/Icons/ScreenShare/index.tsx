import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenShare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 406l172 160-172 160v-92c-166-24-232-136-256-250 60 80 138 116 256 116v-94zM854 256h170v-86h-1024v86h170c-48 0-84 40-84 86v426c0 48 36 86 84 86h684c46 0 84-38 84-86v-426c0-46-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);

export const ScreenShare = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ScreenShare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 406l172 160-172 160v-92c-166-24-232-136-256-250 60 80 138 116 256 116v-94zM854 256h170v-86h-1024v86h170c-48 0-84 40-84 86v426c0 48 36 86 84 86h684c46 0 84-38 84-86v-426c0-46-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);
