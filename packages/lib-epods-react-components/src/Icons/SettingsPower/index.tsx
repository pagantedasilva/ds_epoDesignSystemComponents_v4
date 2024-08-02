import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsPower'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 0v86h86v-86h-86zM706 834c88-62 148-164 148-280 0-188-154-340-342-340s-342 152-342 340c0 116 60 218 148 280l60-60c-74-46-122-128-122-220 0-142 114-256 256-256s256 114 256 256c0 92-50 174-124 218zM554 938v-426h-84v426h84zM470 0v86h84v-86h-84zM298 0v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsPower = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsPower'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 0v86h86v-86h-86zM706 834c88-62 148-164 148-280 0-188-154-340-342-340s-342 152-342 340c0 116 60 218 148 280l60-60c-74-46-122-128-122-220 0-142 114-256 256-256s256 114 256 256c0 92-50 174-124 218zM554 938v-426h-84v426h84zM470 0v86h84v-86h-84zM298 0v86h86v-86h-86z"
        />
      </SvgIcon>
    );
  })
);
