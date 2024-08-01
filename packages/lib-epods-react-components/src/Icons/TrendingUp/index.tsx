import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrendingUp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768h256v-256l-98 98-268-268-170 170-256-256-60 60 316 316 170-170 208 208z"
        />
      </SvgIcon>
    );
  })
);

export const TrendingUp = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrendingUp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768h256v-256l-98 98-268-268-170 170-256-256-60 60 316 316 170-170 208 208z"
        />
      </SvgIcon>
    );
  })
);
