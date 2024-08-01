import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerticalAlignTop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 896h684v-86h-684v86zM342 554l170 172 170-172h-128v-426h-84v426h-128z"
        />
      </SvgIcon>
    );
  })
);

export const VerticalAlignTop = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerticalAlignTop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 896h684v-86h-684v86zM342 554l170 172 170-172h-128v-426h-84v426h-128z"
        />
      </SvgIcon>
    );
  })
);
