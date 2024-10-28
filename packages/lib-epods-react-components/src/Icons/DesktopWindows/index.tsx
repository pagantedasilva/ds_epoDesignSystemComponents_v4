import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DesktopWindows'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342v512h-768v-512h768zM896 938c46 0 86-38 86-84v-512c0-46-40-86-86-86h-298v-86h84v-84h-340v84h84v86h-298c-46 0-86 40-86 86v512c0 46 40 84 86 84h768z"
        />
      </SvgIcon>
    );
  })
);

export const DesktopWindows = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DesktopWindows'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342v512h-768v-512h768zM896 938c46 0 86-38 86-84v-512c0-46-40-86-86-86h-298v-86h84v-84h-340v84h84v86h-298c-46 0-86 40-86 86v512c0 46 40 84 86 84h768z"
        />
      </SvgIcon>
    );
  })
);
