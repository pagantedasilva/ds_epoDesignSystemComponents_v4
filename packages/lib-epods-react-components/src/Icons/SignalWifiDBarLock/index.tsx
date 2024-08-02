import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalWifiDBarLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M662 406v-112l-150-188-494 620c18 12 208 170 494 170s476-158 494-170l-88-112c-12 4-26 4-44 4-120 0-212-92-212-212zM938 342v64c0 34-30 64-64 64s-64-30-64-64v-64h128zM982 342c22 0 42-22 42-44v-170c0-22-20-42-42-42h-214c-22 0-42 20-42 42v170c0 22 20 44 42 44v64c0 60 46 106 106 106s108-46 108-106v-64z"
        />
      </SvgIcon>
    );
  })
);

export const SignalWifiDBarLock = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalWifiDBarLock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M662 406v-112l-150-188-494 620c18 12 208 170 494 170s476-158 494-170l-88-112c-12 4-26 4-44 4-120 0-212-92-212-212zM938 342v64c0 34-30 64-64 64s-64-30-64-64v-64h128zM982 342c22 0 42-22 42-44v-170c0-22-20-42-42-42h-214c-22 0-42 20-42 42v170c0 22 20 44 42 44v64c0 60 46 106 106 106s108-46 108-106v-64z"
        />
      </SvgIcon>
    );
  })
);
