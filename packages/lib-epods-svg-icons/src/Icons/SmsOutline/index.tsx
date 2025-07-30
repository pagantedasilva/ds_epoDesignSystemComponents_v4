import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const SmsOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SmsOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 938.667h-682.667c-46.933 0-85.333-38.4-85.333-85.333v-768l170.667 170.667h597.333c46.933 0 85.333 38.4 85.333 85.333v512c0 46.933-38.4 85.333-85.333 85.333zM853.333 341.333h-632.747l-49.92-49.92v561.92h682.667v-512zM298.667 640h85.333v-85.333h-85.333v85.333zM640 640h85.333v-85.333h-85.333v85.333zM469.333 640h85.333v-85.333h-85.333v85.333z"
        />
      </SvgIcon>
    );
  })
);
