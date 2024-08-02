import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarApplicationDrawers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M649.626 284.444h68.102l43.799 267.299 3.3 20.7 2.998-20.7 44.402-267.299h68.102l57.6 436.799h-67.203l-30.299-268.203-2.099-18.295-3.004 18-43.497 268.498h-55.199l-42.001-267.298-2.998-18-2.099 17.095-30.003 268.203h-66.901l57.003-436.799zM328.3 384.944l29.4-100.5h74.7l-139.8 436.799h-63.9l-142.2-436.799h75l29.7 100.5h137.1zM209.5 446.743l51 172.801 50.1-172.801h-101.1zM480.708 170.667v682.667h62.578v-682.667h-62.578z"
        />
      </SvgIcon>
    );
  })
);

export const SidebarApplicationDrawers = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarApplicationDrawers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M649.626 284.444h68.102l43.799 267.299 3.3 20.7 2.998-20.7 44.402-267.299h68.102l57.6 436.799h-67.203l-30.299-268.203-2.099-18.295-3.004 18-43.497 268.498h-55.199l-42.001-267.298-2.998-18-2.099 17.095-30.003 268.203h-66.901l57.003-436.799zM328.3 384.944l29.4-100.5h74.7l-139.8 436.799h-63.9l-142.2-436.799h75l29.7 100.5h137.1zM209.5 446.743l51 172.801 50.1-172.801h-101.1zM480.708 170.667v682.667h62.578v-682.667h-62.578z"
        />
      </SvgIcon>
    );
  })
);
