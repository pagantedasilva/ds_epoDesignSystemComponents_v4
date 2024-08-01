import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirportShuttle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 554h214l-172 172h-42v-172zM746 278c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM554 554v172h-170v-172h170zM256 278c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM128 554h170v172h-170v-172zM726 810l256-256v-212h-108c0-70-58-128-128-128s-128 58-128 128h-234c0-70-58-128-128-128s-128 58-128 128h-86v384c0 48 40 84 86 84h598z"
        />
      </SvgIcon>
    );
  })
);

export const AirportShuttle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirportShuttle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 554h214l-172 172h-42v-172zM746 278c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM554 554v172h-170v-172h170zM256 278c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM128 554h170v172h-170v-172zM726 810l256-256v-212h-108c0-70-58-128-128-128s-128 58-128 128h-234c0-70-58-128-128-128s-128 58-128 128h-86v384c0 48 40 84 86 84h598z"
        />
      </SvgIcon>
    );
  })
);
