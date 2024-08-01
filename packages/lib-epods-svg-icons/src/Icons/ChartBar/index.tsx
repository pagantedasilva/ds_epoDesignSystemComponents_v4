import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChartBar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 128h-853.333v768h85.333v-682.667h85.333v384h170.667v-384h85.333v554.667h170.667v-554.667h85.333v213.333h170.667v-298.667z"
        />
      </SvgIcon>
    );
  })
);

export const ChartBar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChartBar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 128h-853.333v768h85.333v-682.667h85.333v384h170.667v-384h85.333v554.667h170.667v-554.667h85.333v213.333h170.667v-298.667z"
        />
      </SvgIcon>
    );
  })
);
