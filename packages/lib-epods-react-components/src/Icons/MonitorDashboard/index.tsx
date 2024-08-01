import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MonitorDashboard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 341.333v512h-768v-512h768zM896 938.667c47.128 0 85.333-38.205 85.333-85.333v0-512c0-47.128-38.205-85.333-85.333-85.333v0h-298.667v-85.333h85.333v-85.333h-341.333v85.333h85.333v85.333h-298.667c-47.36 0-85.333 38.4-85.333 85.333v512c0 47.36 37.973 85.333 85.333 85.333h768zM213.333 768h384v-213.333h-384v213.333zM640 768h170.667v-85.333h-170.667v85.333zM810.667 640v-213.333h-170.667v213.333h170.667zM213.333 512h170.667v-85.333h-170.667v85.333zM426.667 512h170.667v-85.333h-170.667v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const MonitorDashboard = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MonitorDashboard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 341.333v512h-768v-512h768zM896 938.667c47.128 0 85.333-38.205 85.333-85.333v0-512c0-47.128-38.205-85.333-85.333-85.333v0h-298.667v-85.333h85.333v-85.333h-341.333v85.333h85.333v85.333h-298.667c-47.36 0-85.333 38.4-85.333 85.333v512c0 47.36 37.973 85.333 85.333 85.333h768zM213.333 768h384v-213.333h-384v213.333zM640 768h170.667v-85.333h-170.667v85.333zM810.667 640v-213.333h-170.667v213.333h170.667zM213.333 512h170.667v-85.333h-170.667v85.333zM426.667 512h170.667v-85.333h-170.667v85.333z"
        />
      </SvgIcon>
    );
  })
);
