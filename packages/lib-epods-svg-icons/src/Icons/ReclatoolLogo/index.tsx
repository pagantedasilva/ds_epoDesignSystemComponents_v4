import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const ReclatoolLogo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ReclatoolLogo'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 332.8v-204.8h235.989l148.011 149.333v349.867h-298.667v-294.4h-85.333zM563.2 819.2l119.467-119.467v87.467h98.133c5.891 0 10.667-4.776 10.667-10.667v0-85.333h64v85.333c0 41.237-33.429 74.667-74.667 74.667v0h-98.133v87.467l-119.467-119.467zM341.333 236.8h-98.133c-5.891 0-10.667 4.776-10.667 10.667v0 85.333h-64v-85.333c0-41.216 33.408-74.667 74.667-74.667h98.133v-87.467l119.467 119.467-119.467 119.467v-87.467zM448 810.667v-328.533h-234.667v237.781l90.795 90.837h143.872zM268.8 896l-140.8-140.8v-358.4h405.333v499.2h-264.533z" />
      </SvgIcon>
    );
  })
);
