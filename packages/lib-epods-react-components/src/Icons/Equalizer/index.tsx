import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Equalizer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 640h172v-470h-172v470zM170 170v342h172v-342h-172zM426 170v684h172v-684h-172z"
        />
      </SvgIcon>
    );
  })
);

export const Equalizer = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Equalizer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 640h172v-470h-172v470zM170 170v342h172v-342h-172zM426 170v684h172v-684h-172z"
        />
      </SvgIcon>
    );
  })
);
