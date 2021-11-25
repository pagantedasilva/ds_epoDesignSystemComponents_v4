import React from 'react';
import { SvgIcon } from '../SvgIcon';



export const CalendarToday = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'CalendarToday'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="M822.303 861.090h-38.789v77.575h-77.575v-77.575h-387.879v77.575h-77.575v-77.575h-38.789c-42.667 0-77.575-34.909-77.575-77.575v-620.607c0-42.667 34.909-77.575 77.575-77.575h620.607c42.667 0 77.575 34.909 77.575 77.575v620.607c0 42.667-34.909 77.575-77.575 77.575zM822.303 162.91h-620.607v504.243h620.607v-504.243z" />,
  </SvgIcon>;
}));
