import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermScanWifi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 682h84v86h-84v-86zM554 342v256h-84v-256h84zM512 896c216 0 378-80 512-182l-512-628-512 630c134 102 296 180 512 180z"
        />
      </SvgIcon>
    );
  })
);

export const PermScanWifi = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermScanWifi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 682h84v86h-84v-86zM554 342v256h-84v-256h84zM512 896c216 0 378-80 512-182l-512-628-512 630c134 102 296 180 512 180z"
        />
      </SvgIcon>
    );
  })
);
