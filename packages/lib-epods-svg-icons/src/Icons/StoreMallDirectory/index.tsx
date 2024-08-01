import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StoreMallDirectory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 256v170h-256v-170h256zM896 426h-42v-256h-86v256h-170v-256h-428v256h-42v86l42 214h684l42-214v-86zM854 854v-86h-684v86h684z"
        />
      </SvgIcon>
    );
  })
);

export const StoreMallDirectory = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StoreMallDirectory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 256v170h-256v-170h256zM896 426h-42v-256h-86v256h-170v-256h-428v256h-42v86l42 214h684l42-214v-86zM854 854v-86h-684v86h684z"
        />
      </SvgIcon>
    );
  })
);
