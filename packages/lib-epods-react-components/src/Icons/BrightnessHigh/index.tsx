import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessHigh'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 682c94 0 170-76 170-170s-76-170-170-170-170 76-170 170 76 170 170 170zM512 256c142 0 256 114 256 256s-114 256-256 256-256-114-256-256 114-256 256-256zM854 654l140-142-140-142v-200h-200l-142-140-142 140h-200v200l-140 142 140 142v200h200l142 140 142-140h200v-200z"
        />
      </SvgIcon>
    );
  })
);

export const BrightnessHigh = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessHigh'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 682c94 0 170-76 170-170s-76-170-170-170-170 76-170 170 76 170 170 170zM512 256c142 0 256 114 256 256s-114 256-256 256-256-114-256-256 114-256 256-256zM854 654l140-142-140-142v-200h-200l-142-140-142 140h-200v200l-140 142 140 142v200h200l142 140 142-140h200v-200z"
        />
      </SvgIcon>
    );
  })
);
