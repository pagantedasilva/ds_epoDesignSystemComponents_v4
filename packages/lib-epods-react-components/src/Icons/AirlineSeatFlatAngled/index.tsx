import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatFlatAngled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M312 588c-64-30-142-4-172 60s-4 142 60 172 142 4 172-60 4-142-60-172zM64 506l30 80 810-292-28-80-194 68v-68h-340v192zM950 414l-30-80-528 190 90 242 364-132c90-32 136-130 104-220z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatFlatAngled = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatFlatAngled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M312 588c-64-30-142-4-172 60s-4 142 60 172 142 4 172-60 4-142-60-172zM64 506l30 80 810-292-28-80-194 68v-68h-340v192zM950 414l-30-80-528 190 90 242 364-132c90-32 136-130 104-220z"
        />
      </SvgIcon>
    );
  })
);
