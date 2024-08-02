import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalWifiOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M140 962c244.604-245.396 490.948-489.052 734-736l-54-54-142 142-166-206-496 618c10 8 64 52 156 94l-86 88zM1008 726l-232-290-442 440c54 12 114 20 178 20 286 0 476-156 496-170z"
        />
      </SvgIcon>
    );
  })
);

export const SignalWifiOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalWifiOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M140 962c244.604-245.396 490.948-489.052 734-736l-54-54-142 142-166-206-496 618c10 8 64 52 156 94l-86 88zM1008 726l-232-290-442 440c54 12 114 20 178 20 286 0 476-156 496-170z"
        />
      </SvgIcon>
    );
  })
);
