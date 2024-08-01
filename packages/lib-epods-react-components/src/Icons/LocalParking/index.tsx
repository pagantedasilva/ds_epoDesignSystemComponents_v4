import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalParking'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M564 554c46 0 84 40 84 86s-38 86-84 86h-138v-172h138zM554 896c142 0 256-114 256-256s-114-256-256-256h-128v-256h-170v768h298z"
        />
      </SvgIcon>
    );
  })
);

export const LocalParking = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalParking'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M564 554c46 0 84 40 84 86s-38 86-84 86h-138v-172h138zM554 896c142 0 256-114 256-256s-114-256-256-256h-128v-256h-170v768h298z"
        />
      </SvgIcon>
    );
  })
);
