import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DesktopMac'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 426v428h-768v-428h768zM896 938c46 0 86-38 86-84v-512c0-46-40-86-86-86h-298l84-128v-42h-340v42l84 128h-298c-46 0-86 40-86 86v512c0 46 40 84 86 84h768z"
        />
      </SvgIcon>
    );
  })
);

export const DesktopMac = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DesktopMac'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 426v428h-768v-428h768zM896 938c46 0 86-38 86-84v-512c0-46-40-86-86-86h-298l84-128v-42h-340v42l84 128h-298c-46 0-86 40-86 86v512c0 46 40 84 86 84h768z"
        />
      </SvgIcon>
    );
  })
);
