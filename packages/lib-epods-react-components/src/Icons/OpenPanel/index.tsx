import React from 'react';
import { SvgIcon } from '../SvgIcon';



export const OpenPanel = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'OpenPanel'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="M254.866 254.864v598.469h-84.198v-598.469c-0.002-0.186-0.004-0.408-0.004-0.632 0-23.36 9.576-44.484 25.020-59.656l0.010-0.010c14.63-14.504 34.668-23.564 56.824-23.894l0.062-0.002h600.741v84.198zM399.364 338.489l367.5 367.5v-223.001l86.472-1.138v369.776h-369.776v-84.762l224.141-1.704-367.5-367.5 59.162-59.162z" />,
  </SvgIcon>;
}));
