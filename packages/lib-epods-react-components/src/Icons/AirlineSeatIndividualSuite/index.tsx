import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatIndividualSuite'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726c94 0 172-78 172-172v-256h-940v428h86v-300h342v300h340zM298 470c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatIndividualSuite = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatIndividualSuite'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 726c94 0 172-78 172-172v-256h-940v428h86v-300h342v300h340zM298 470c-70 0-128 58-128 128s58 128 128 128 128-58 128-128-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);
