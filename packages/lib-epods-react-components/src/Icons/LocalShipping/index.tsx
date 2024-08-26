import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalShipping'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 234c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM832 618h-106v-106h190zM256 234c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM854 682l128-170v-214h-86c0-70-58-128-128-128s-128 58-128 128h-256c0-70-58-128-128-128s-128 58-128 128h-86v470c0 46 40 86 86 86h598v-172h128z"
        />
      </SvgIcon>
    );
  })
);

export const LocalShipping = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalShipping'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 234c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM832 618h-106v-106h190zM256 234c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM854 682l128-170v-214h-86c0-70-58-128-128-128s-128 58-128 128h-256c0-70-58-128-128-128s-128 58-128 128h-86v470c0 46 40 86 86 86h598v-172h128z"
        />
      </SvgIcon>
    );
  })
);
