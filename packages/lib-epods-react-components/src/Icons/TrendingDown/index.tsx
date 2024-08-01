import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrendingDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 256l98 98-208 208-170-170-316 316 60 60 256-256 170 170 268-268 98 98v-256h-256z"
        />
      </SvgIcon>
    );
  })
);

export const TrendingDown = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrendingDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 256l98 98-208 208-170-170-316 316 60 60 256-256 170 170 268-268 98 98v-256h-256z"
        />
      </SvgIcon>
    );
  })
);
