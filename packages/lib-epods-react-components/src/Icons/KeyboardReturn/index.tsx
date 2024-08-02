import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardReturn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726h86v-256h-648l154-154-60-60-256 256 256 256 60-60-154-154h562v172z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardReturn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardReturn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726h86v-256h-648l154-154-60-60-256 256 256 256 60-60-154-154h562v172z"
        />
      </SvgIcon>
    );
  })
);
