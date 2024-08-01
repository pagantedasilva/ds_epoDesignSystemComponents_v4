import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TabletMac'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 214v682h-640v-682h640zM490 42c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM790 1024c58 0 106-48 106-106v-812c0-58-48-106-106-106h-598c-58 0-106 48-106 106v812c0 58 48 106 106 106h598z"
        />
      </SvgIcon>
    );
  })
);

export const TabletMac = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TabletMac'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 214v682h-640v-682h640zM490 42c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM790 1024c58 0 106-48 106-106v-812c0-58-48-106-106-106h-598c-58 0-106 48-106 106v812c0 58 48 106 106 106h598z"
        />
      </SvgIcon>
    );
  })
);
