import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VpnKey'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 426c46 0 86 40 86 86s-40 86-86 86-84-40-84-86 38-86 84-86zM540 598h442v-172h-86v-170h-170v170h-186c-34-100-130-170-242-170-142 0-256 114-256 256s114 256 256 256c112 0 208-70 242-170z"
        />
      </SvgIcon>
    );
  })
);

export const VpnKey = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VpnKey'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 426c46 0 86 40 86 86s-40 86-86 86-84-40-84-86 38-86 84-86zM540 598h442v-172h-86v-170h-170v170h-186c-34-100-130-170-242-170-142 0-256 114-256 256s114 256 256 256c112 0 208-70 242-170z"
        />
      </SvgIcon>
    );
  })
);
