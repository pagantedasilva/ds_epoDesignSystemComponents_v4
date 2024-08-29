import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BluetoothConnected'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 598l86-86-86-86-84 86zM634 328l-80 82v-162zM554 776v-162l80 82zM756 696l-184-184 184-184-244-242h-42v324l-196-196-60 60 238 238-238 238 60 60 196-196v324h42zM298 512l-84-86-86 86 86 86z"
        />
      </SvgIcon>
    );
  })
);

export const BluetoothConnected = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BluetoothConnected'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 598l86-86-86-86-84 86zM634 328l-80 82v-162zM554 776v-162l80 82zM756 696l-184-184 184-184-244-242h-42v324l-196-196-60 60 238 238-238 238 60 60 196-196v324h42zM298 512l-84-86-86 86 86 86z"
        />
      </SvgIcon>
    );
  })
);
