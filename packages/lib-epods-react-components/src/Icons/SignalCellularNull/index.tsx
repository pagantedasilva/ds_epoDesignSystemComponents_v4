import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalCellularNull'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M938 938v-852h-852zM854 732l-562-562h562v562z" />
      </SvgIcon>
    );
  })
);

export const SignalCellularNull = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SignalCellularNull'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M938 938v-852h-852zM854 732l-562-562h562v562z" />
      </SvgIcon>
    );
  })
);
