import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirplanemodeInactive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 800l54 54 672-672-54-54-246 244v-158l86-64v-64l-150 42-148-42v64l84 64v234l-340-106v84l254 160zM554 640l342-214v-84l-136 42-334 334v156c0 36 28 64 64 64s64-28 64-64v-234z"
        />
      </SvgIcon>
    );
  })
);

export const AirplanemodeInactive = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirplanemodeInactive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 800l54 54 672-672-54-54-246 244v-158l86-64v-64l-150 42-148-42v64l84 64v234l-340-106v84l254 160zM554 640l342-214v-84l-136 42-334 334v156c0 36 28 64 64 64s64-28 64-64v-234z"
        />
      </SvgIcon>
    );
  })
);
