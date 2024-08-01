import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsBluetooth'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M634 414l-80 80v-160zM554 860v-160l80 80zM756 780l-184-182 184-184-244-244h-42v324l-196-196-60 60 238 240-238 238 60 60 196-196v324h42zM640 0v86h86v-86h-86zM298 0v86h86v-86h-86zM470 0v86h84v-86h-84z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsBluetooth = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsBluetooth'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M634 414l-80 80v-160zM554 860v-160l80 80zM756 780l-184-182 184-184-244-244h-42v324l-196-196-60 60 238 240-238 238 60 60 196-196v324h42zM640 0v86h86v-86h-86zM298 0v86h86v-86h-86zM470 0v86h84v-86h-84z"
        />
      </SvgIcon>
    );
  })
);
