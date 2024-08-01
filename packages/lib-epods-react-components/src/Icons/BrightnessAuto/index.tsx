import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessAuto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M610 342h82l-138 384h-84l-138-384h82l30 84h136zM854 654l140-142-140-142v-200h-200l-142-140-142 140h-200v200l-140 142 140 142v200h200l142 140 142-140h200v-200zM462 484l50 156 50-156h-100z"
        />
      </SvgIcon>
    );
  })
);

export const BrightnessAuto = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessAuto'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M610 342h82l-138 384h-84l-138-384h82l30 84h136zM854 654l140-142-140-142v-200h-200l-142-140-142 140h-200v200l-140 142 140 142v200h200l142 140 142-140h200v-200zM462 484l50 156 50-156h-100z"
        />
      </SvgIcon>
    );
  })
);
