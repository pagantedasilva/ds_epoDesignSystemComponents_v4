import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalWifiDBar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 108l-496 618c20 14 210 170 496 170s476-156 496-170z"
        />
      </SvgIcon>
    );
  })
);

export const SignalWifiDBar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalWifiDBar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 108l-496 618c20 14 210 170 496 170s476-156 496-170z"
        />
      </SvgIcon>
    );
  })
);
