import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NetworkWifi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M872.5 557.172c0.568-0.445 1.068-0.837 1.5-1.172l-362-448-362 448c0.431 0.335 0.931 0.727 1.5 1.172l-135.5 168.828c20 14 210 170 496 170s476-156 496-170z"
        />
      </SvgIcon>
    );
  })
);

export const NetworkWifi = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NetworkWifi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M872.5 557.172c0.568-0.445 1.068-0.837 1.5-1.172l-362-448-362 448c0.431 0.335 0.931 0.727 1.5 1.172l-135.5 168.828c20 14 210 170 496 170s476-156 496-170z"
        />
      </SvgIcon>
    );
  })
);
