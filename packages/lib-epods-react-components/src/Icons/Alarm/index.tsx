import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Alarm'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c166 0 298 134 298 300s-132 298-298 298-298-132-298-298 132-300 298-300zM512 854c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM534 682v-224l170-100-32-52-202 120v256h64zM336 880l-196-164-54 64 196 164zM938 780l-54-66-196 166 54 64z"
        />
      </SvgIcon>
    );
  })
);

export const Alarm = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Alarm'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c166 0 298 134 298 300s-132 298-298 298-298-132-298-298 132-300 298-300zM512 854c212 0 384-172 384-384s-172-384-384-384-384 172-384 384 172 384 384 384zM534 682v-224l170-100-32-52-202 120v256h64zM336 880l-196-164-54 64 196 164zM938 780l-54-66-196 166 54 64z"
        />
      </SvgIcon>
    );
  })
);
