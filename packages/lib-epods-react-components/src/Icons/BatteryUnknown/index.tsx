import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BatteryUnknown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M610 482c18 18 30 44 30 72 0 70-58 128-128 128s-128-58-128-128h64c0 36 28 64 64 64s64-28 64-64c0-18-6-32-18-44l-40-40c-20-20-40-50-40-86h68c0 20 16 48 36 68 12 12 28 30 28 30zM552 258v82h-80v-82h80zM668 854c32 0 58-26 58-58v-654c0-32-26-56-58-56h-312c-32 0-58 24-58 56v654c0 32 26 58 58 58h70v84h172v-84h70z"
        />
      </SvgIcon>
    );
  })
);

export const BatteryUnknown = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BatteryUnknown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M610 482c18 18 30 44 30 72 0 70-58 128-128 128s-128-58-128-128h64c0 36 28 64 64 64s64-28 64-64c0-18-6-32-18-44l-40-40c-20-20-40-50-40-86h68c0 20 16 48 36 68 12 12 28 30 28 30zM552 258v82h-80v-82h80zM668 854c32 0 58-26 58-58v-654c0-32-26-56-58-56h-312c-32 0-58 24-58 56v654c0 32 26 58 58 58h70v84h172v-84h70z"
        />
      </SvgIcon>
    );
  })
);
