import React from 'react';
import { SvgIcon } from '../SvgIcon';



export const AccessAlarms = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'AccessAlarms'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="M512 170c166 0 298 134 298 300s-132 298-298 298-298-132-298-298 132-300 298-300zM512 854c214 0 384-170 384-384s-170-384-384-384-384 170-384 384 170 384 384 384zM534 682v-226l170-102-34-52-200 124v256h64zM338 878l-198-162-54 64 196 162zM938 780l-54-64-198 168 56 64z" />,
  </SvgIcon>;
}));
