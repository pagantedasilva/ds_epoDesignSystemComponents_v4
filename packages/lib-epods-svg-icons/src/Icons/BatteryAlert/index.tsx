import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BatteryAlert'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 426v214h-84v-214h84zM554 256v86h-84v-86h84zM668 854c32 0 58-26 58-58v-654c0-32-26-56-58-56h-312c-32 0-58 24-58 56v654c0 32 26 58 58 58h70v84h172v-84h70z"
        />
      </SvgIcon>
    );
  })
);

export const BatteryAlert = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BatteryAlert'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 426v214h-84v-214h84zM554 256v86h-84v-86h84zM668 854c32 0 58-26 58-58v-654c0-32-26-56-58-56h-312c-32 0-58 24-58 56v654c0 32 26 58 58 58h70v84h172v-84h70z"
        />
      </SvgIcon>
    );
  })
);
