import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BluetoothDisabled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 248l80 80-80 82v-162zM230 854l624-624-60-60-98 98-184-182h-42v324l-196-196-60 60 238 238-282 282zM554 776v-138l-84 86v214h42l244-242-130-130-60 60 68 70z"
        />
      </SvgIcon>
    );
  })
);

export const BluetoothDisabled = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BluetoothDisabled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 248l80 80-80 82v-162zM230 854l624-624-60-60-98 98-184-182h-42v324l-196-196-60 60 238 238-282 282zM554 776v-138l-84 86v214h42l244-242-130-130-60 60 68 70z"
        />
      </SvgIcon>
    );
  })
);
