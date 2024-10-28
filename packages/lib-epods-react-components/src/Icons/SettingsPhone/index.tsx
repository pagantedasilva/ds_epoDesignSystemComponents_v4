import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsPhone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 640h86v-86h-86v86zM854 362c24 0 42-18 42-42v-150c0-24-18-42-42-42-400 0-726 326-726 726 0 24 18 42 42 42h150c24 0 42-18 42-42 0-54 8-104 24-152 4-14 2-32-10-44l-94-94c62-120 162-220 282-282l94 94c12 12 30 14 44 10 48-16 98-24 152-24zM726 640v-86h-86v86h86zM554 640v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsPhone = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsPhone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 640h86v-86h-86v86zM854 362c24 0 42-18 42-42v-150c0-24-18-42-42-42-400 0-726 326-726 726 0 24 18 42 42 42h150c24 0 42-18 42-42 0-54 8-104 24-152 4-14 2-32-10-44l-94-94c62-120 162-220 282-282l94 94c12 12 30 14 44 10 48-16 98-24 152-24zM726 640v-86h-86v86h86zM554 640v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);
