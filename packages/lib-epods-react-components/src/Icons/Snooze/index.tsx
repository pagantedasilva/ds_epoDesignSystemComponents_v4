import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Snooze'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 554v86h256v-76l-154-180h154v-86h-256v78l154 178h-154zM512 170c166 0 298 134 298 300s-132 298-298 298-298-132-298-298 132-300 298-300zM512 854c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM938 780l-54-66-196 166 54 64zM336 880l-196-164-54 64 196 164z"
        />
      </SvgIcon>
    );
  })
);

export const Snooze = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Snooze'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 554v86h256v-76l-154-180h154v-86h-256v78l154 178h-154zM512 170c166 0 298 134 298 300s-132 298-298 298-298-132-298-298 132-300 298-300zM512 854c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM938 780l-54-66-196 166 54 64zM336 880l-196-164-54 64 196 164z"
        />
      </SvgIcon>
    );
  })
);
