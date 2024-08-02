import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AlarmAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 640v-128h128v-86h-128v-128h-84v128h-128v86h128v128h84zM512 170c166 0 298 134 298 300s-132 298-298 298-298-132-298-298 132-300 298-300zM512 854c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM938 780l-54-66-196 166 54 64zM336 880l-196-164-54 64 196 164z"
        />
      </SvgIcon>
    );
  })
);

export const AlarmAdd = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AlarmAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 640v-128h128v-86h-128v-128h-84v128h-128v86h128v128h84zM512 170c166 0 298 134 298 300s-132 298-298 298-298-132-298-298 132-300 298-300zM512 854c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM938 780l-54-66-196 166 54 64zM336 880l-196-164-54 64 196 164z"
        />
      </SvgIcon>
    );
  })
);
