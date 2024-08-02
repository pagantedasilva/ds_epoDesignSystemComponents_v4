import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PieChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M556 468h382c-20-202-180-362-382-382v382zM556 938c202-20 362-180 382-382h-382v382zM470 938v-852c-216 22-384 204-384 426s168 404 384 426z"
        />
      </SvgIcon>
    );
  })
);

export const PieChart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PieChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M556 468h382c-20-202-180-362-382-382v382zM556 938c202-20 362-180 382-382h-382v382zM470 938v-852c-216 22-384 204-384 426s168 404 384 426z"
        />
      </SvgIcon>
    );
  })
);
