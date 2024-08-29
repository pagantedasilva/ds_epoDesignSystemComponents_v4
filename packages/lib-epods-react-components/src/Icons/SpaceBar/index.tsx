import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpaceBar'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M768 640h86v-256h-684v256h86v-170h512v170z" />
      </SvgIcon>
    );
  })
);

export const SpaceBar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpaceBar'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M768 640h86v-256h-684v256h86v-170h512v170z" />
      </SvgIcon>
    );
  })
);
