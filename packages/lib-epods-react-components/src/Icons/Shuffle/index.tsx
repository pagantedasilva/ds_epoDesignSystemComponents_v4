import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Shuffle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M632 452l134-134 88 88v-236h-236l88 88-134 134zM618 854h236v-236l-88 88-536-536-60 60 536 536zM452 632l-60-60-222 222 60 60z"
        />
      </SvgIcon>
    );
  })
);

export const Shuffle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Shuffle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M632 452l134-134 88 88v-236h-236l88 88-134 134zM618 854h236v-236l-88 88-536-536-60 60 536 536zM452 632l-60-60-222 222 60 60z"
        />
      </SvgIcon>
    );
  })
);
