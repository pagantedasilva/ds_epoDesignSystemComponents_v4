import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatLegroomNormal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M874 256c36 0 64-28 64-64s-28-64-64-64h-192v298h-298c-70 0-128 58-128 128v342h256v-256h214c46 0 84-40 84-86v-298h64zM214 512c0-70 58-128 128-128h256v-86h-256c-118 0-214 96-214 214v384h86v-384z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatLegroomNormal = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatLegroomNormal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M874 256c36 0 64-28 64-64s-28-64-64-64h-192v298h-298c-70 0-128 58-128 128v342h256v-256h214c46 0 84-40 84-86v-298h64zM214 512c0-70 58-128 128-128h256v-86h-256c-118 0-214 96-214 214v384h86v-384z"
        />
      </SvgIcon>
    );
  })
);
