import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarApplication'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M581.45 384.944l29.4-100.5h74.701l-139.798 436.799h-63.9l-142.2-436.799h75l29.7 100.5h137.097zM462.653 446.743l51 172.801 50.1-172.801h-101.1z"
        />
      </SvgIcon>
    );
  })
);

export const SidebarApplication = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarApplication'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M581.45 384.944l29.4-100.5h74.701l-139.798 436.799h-63.9l-142.2-436.799h75l29.7 100.5h137.097zM462.653 446.743l51 172.801 50.1-172.801h-101.1z"
        />
      </SvgIcon>
    );
  })
);
