import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirplanemodeActive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342l-342 106v-234l86-64v-64l-150 42-148-42v64l84 64v234l-340-106v84l340 214v234c0 36 28 64 64 64s64-28 64-64v-234l342-214v-84z"
        />
      </SvgIcon>
    );
  })
);

export const AirplanemodeActive = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirplanemodeActive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342l-342 106v-234l86-64v-64l-150 42-148-42v64l84 64v234l-340-106v84l340 214v234c0 36 28 64 64 64s64-28 64-64v-234l342-214v-84z"
        />
      </SvgIcon>
    );
  })
);
