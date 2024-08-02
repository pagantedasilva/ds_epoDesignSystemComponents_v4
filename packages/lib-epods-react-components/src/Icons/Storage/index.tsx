import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Storage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 554v-84h86v84h-86zM86 426v172h852v-172h-852zM256 726v84h-86v-84h86zM86 854h852v-172h-852v172zM170 298v-84h86v84h-86zM86 170v172h852v-172h-852z"
        />
      </SvgIcon>
    );
  })
);

export const Storage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Storage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 554v-84h86v84h-86zM86 426v172h852v-172h-852zM256 726v84h-86v-84h86zM86 854h852v-172h-852v172zM170 298v-84h86v84h-86zM86 170v172h852v-172h-852z"
        />
      </SvgIcon>
    );
  })
);
