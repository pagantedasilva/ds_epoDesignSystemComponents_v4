import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsTransit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 554v214h-214v-214h214zM704 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM470 554v214h-214v-214h214zM320 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 938c188 0 342-20 342-170v-406c0-82-68-148-150-148l64-64v-22h-512v22l64 64c-82 0-150 66-150 148v406c0 150 154 170 342 170z"
        />
      </SvgIcon>
    );
  })
);

export const DirectionsTransit = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsTransit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 554v214h-214v-214h214zM704 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM470 554v214h-214v-214h214zM320 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 938c188 0 342-20 342-170v-406c0-82-68-148-150-148l64-64v-22h-512v22l64 64c-82 0-150 66-150 148v406c0 150 154 170 342 170z"
        />
      </SvgIcon>
    );
  })
);
