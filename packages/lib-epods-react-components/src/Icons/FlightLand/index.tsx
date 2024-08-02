import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlightLand'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 408c-136.472 37.528-274.090 73.91-412 110l-68 20v220l62-16 40-100 212-56v352l82-22 118-384 226-60c34-10 54-46 46-80-10-34-44-52-78-44zM106 214h812v-86h-812v86z"
        />
      </SvgIcon>
    );
  })
);

export const FlightLand = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlightLand'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 408c-136.472 37.528-274.090 73.91-412 110l-68 20v220l62-16 40-100 212-56v352l82-22 118-384 226-60c34-10 54-46 46-80-10-34-44-52-78-44zM106 214h812v-86h-812v86z"
        />
      </SvgIcon>
    );
  })
);
