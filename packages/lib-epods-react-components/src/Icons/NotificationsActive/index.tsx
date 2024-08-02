import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotificationsActive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 86c-48 0-86 38-86 84h170c0-49.675-37.225-84-84-84zM768 554v-212l86-86v-42h-684v42l86 86v212c0 132 70 240 192 270v30c0 36 28 64 64 64s64-28 64-64v-30c122-30 192-140 192-270zM852 576c-6 114-64 212-150 274l60 60c102-78 170-198 176-334h-86zM324 850c-88-62-146-160-152-274h-86c6 136 74 256 176 334z"
        />
      </SvgIcon>
    );
  })
);

export const NotificationsActive = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotificationsActive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 86c-48 0-86 38-86 84h170c0-49.675-37.225-84-84-84zM768 554v-212l86-86v-42h-684v42l86 86v212c0 132 70 240 192 270v30c0 36 28 64 64 64s64-28 64-64v-30c122-30 192-140 192-270zM852 576c-6 114-64 212-150 274l60 60c102-78 170-198 176-334h-86zM324 850c-88-62-146-160-152-274h-86c6 136 74 256 176 334z"
        />
      </SvgIcon>
    );
  })
);
