import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatReclineNormal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 168l-62-62-150 150h-216c-70 0-128 58-128 128v246c0 52 44 96 96 96h2c29.673 0 54.798-16.798 70-32l60-66c46-50 130-86 200-86v-94c-82 0-176 44-236 94v-158h148zM256 342c0-70 58-128 128-128h256v-86h-256c-118 0-214 96-214 214v384h86v-384zM324 794c-34 34-34 86 0 120s86 34 120 0 34-86 0-120-86-34-120 0z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatReclineNormal = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatReclineNormal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 168l-62-62-150 150h-216c-70 0-128 58-128 128v246c0 52 44 96 96 96h2c29.673 0 54.798-16.798 70-32l60-66c46-50 130-86 200-86v-94c-82 0-176 44-236 94v-158h148zM256 342c0-70 58-128 128-128h256v-86h-256c-118 0-214 96-214 214v384h86v-384zM324 794c-34 34-34 86 0 120s86 34 120 0 34-86 0-120-86-34-120 0z"
        />
      </SvgIcon>
    );
  })
);
