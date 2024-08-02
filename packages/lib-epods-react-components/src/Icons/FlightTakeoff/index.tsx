import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlightTakeoff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M942 612c8-34-12-68-46-78-137.558-36.442-275.002-72.998-412-110l-226-60-68-20c-37.52 63.813-74.693 127.974-112 192l62 16 84-64 212 56-176 306 82 22 294-274 228 60c34 10 70-12 78-46zM106 214h812v-86h-812v86z"
        />
      </SvgIcon>
    );
  })
);

export const FlightTakeoff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlightTakeoff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M942 612c8-34-12-68-46-78-137.558-36.442-275.002-72.998-412-110l-226-60-68-20c-37.52 63.813-74.693 127.974-112 192l62 16 84-64 212 56-176 306 82 22 294-274 228 60c34 10 70-12 78-46zM106 214h812v-86h-812v86z"
        />
      </SvgIcon>
    );
  })
);
