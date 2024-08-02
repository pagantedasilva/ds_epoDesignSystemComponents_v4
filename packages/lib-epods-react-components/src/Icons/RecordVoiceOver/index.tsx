import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RecordVoiceOver'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M856 938c166-172 166-430 0-596l-70 68c118 136 118 332 0 460zM716 796c86-94 86-224 0-310l-72 72c36 50 36 116 0 166zM384 384c114 0 342-56 342-170v-86h-684v86c0 114 228 170 342 170zM214 640c0 94 76 170 170 170s170-76 170-170-76-170-170-170-170 76-170 170z"
        />
      </SvgIcon>
    );
  })
);

export const RecordVoiceOver = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RecordVoiceOver'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M856 938c166-172 166-430 0-596l-70 68c118 136 118 332 0 460zM716 796c86-94 86-224 0-310l-72 72c36 50 36 116 0 166zM384 384c114 0 342-56 342-170v-86h-684v86c0 114 228 170 342 170zM214 640c0 94 76 170 170 170s170-76 170-170-76-170-170-170-170 76-170 170z"
        />
      </SvgIcon>
    );
  })
);
