import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TabletAndroid'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M822 214v682h-620v-682h620zM598 86v42h-172v-42h172zM768 1024c70 0 128-58 128-128v-768c0-70-58-128-128-128h-512c-70 0-128 58-128 128v768c0 70 58 128 128 128h512z"
        />
      </SvgIcon>
    );
  })
);

export const TabletAndroid = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TabletAndroid'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M822 214v682h-620v-682h620zM598 86v42h-172v-42h172zM768 1024c70 0 128-58 128-128v-768c0-70-58-128-128-128h-512c-70 0-128 58-128 128v768c0 70 58 128 128 128h512z"
        />
      </SvgIcon>
    );
  })
);
