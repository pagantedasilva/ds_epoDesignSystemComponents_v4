import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeviceHub'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 342h170v-214h-214v130l-170 180-170-180v-130h-214v214h170l172 170v136c-50 18-86 64-86 120 0 70 58 128 128 128s128-58 128-128c0-56-36-102-86-120v-136z"
        />
      </SvgIcon>
    );
  })
);

export const DeviceHub = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeviceHub'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 342h170v-214h-214v130l-170 180-170-180v-130h-214v214h170l172 170v136c-50 18-86 64-86 120 0 70 58 128 128 128s128-58 128-128c0-56-36-102-86-120v-136z"
        />
      </SvgIcon>
    );
  })
);
