import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CalendarToday'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M822.304 861.090h-38.789v77.574h-77.574v-77.574h-387.88v77.574h-77.574v-77.574h-38.789c-42.668 0-77.574-34.909-77.574-77.574v-620.61c0-42.668 34.909-77.574 77.574-77.574h620.61c42.668 0 77.574 34.909 77.574 77.574v620.61c0 42.668-34.909 77.574-77.574 77.574zM822.304 162.91h-620.61v504.245h620.61v-504.245z"
        />
      </SvgIcon>
    );
  })
);

export const CalendarToday = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CalendarToday'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M822.304 861.090h-38.789v77.574h-77.574v-77.574h-387.88v77.574h-77.574v-77.574h-38.789c-42.668 0-77.574-34.909-77.574-77.574v-620.61c0-42.668 34.909-77.574 77.574-77.574h620.61c42.668 0 77.574 34.909 77.574 77.574v620.61c0 42.668-34.909 77.574-77.574 77.574zM822.304 162.91h-620.61v504.245h620.61v-504.245z"
        />
      </SvgIcon>
    );
  })
);
