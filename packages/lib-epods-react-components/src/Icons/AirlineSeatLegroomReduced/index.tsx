import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatLegroomReduced'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 512c0-70 58-128 128-128h170v-86h-170c-118 0-214 96-214 214v384h86v-384zM852 204c8-40-22-76-62-76h-192v128l42 170h-256c-70 0-128 58-128 128v342h256v-256h214c46 0 84-40 84-86l-84-298h60c32 0 60-22 66-52z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatLegroomReduced = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatLegroomReduced'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 512c0-70 58-128 128-128h170v-86h-170c-118 0-214 96-214 214v384h86v-384zM852 204c8-40-22-76-62-76h-192v128l42 170h-256c-70 0-128 58-128 128v342h256v-256h214c46 0 84-40 84-86l-84-298h60c32 0 60-22 66-52z"
        />
      </SvgIcon>
    );
  })
);
