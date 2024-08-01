import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarDrawers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M395.25 284.444h68.1l43.8 267.299 3.3 20.7 3-20.7 44.4-267.299h68.098l57.6 436.799h-67.197l-30.299-268.203-2.105-18.295-2.998 18-43.5 268.498h-55.2l-42-267.298-3-18-2.1 17.095-30 268.203h-66.9l57-436.799z"
        />
      </SvgIcon>
    );
  })
);

export const SidebarDrawers = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarDrawers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M395.25 284.444h68.1l43.8 267.299 3.3 20.7 3-20.7 44.4-267.299h68.098l57.6 436.799h-67.197l-30.299-268.203-2.105-18.295-2.998 18-43.5 268.498h-55.2l-42-267.298-3-18-2.1 17.095-30 268.203h-66.9l57-436.799z"
        />
      </SvgIcon>
    );
  })
);
