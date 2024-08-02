import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsRailway'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 598v212h-512v-212h512zM512 298c46 0 86 40 86 86s-40 86-86 86-86-40-86-86 40-86 86-86zM170 362v448c0 150 154 172 342 172s342-22 342-172v-448c0-82-68-148-150-148l64-64v-22h-512v22l64 64c-82 0-150 66-150 148z"
        />
      </SvgIcon>
    );
  })
);

export const DirectionsRailway = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsRailway'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 598v212h-512v-212h512zM512 298c46 0 86 40 86 86s-40 86-86 86-86-40-86-86 40-86 86-86zM170 362v448c0 150 154 172 342 172s342-22 342-172v-448c0-82-68-148-150-148l64-64v-22h-512v22l64 64c-82 0-150 66-150 148z"
        />
      </SvgIcon>
    );
  })
);
