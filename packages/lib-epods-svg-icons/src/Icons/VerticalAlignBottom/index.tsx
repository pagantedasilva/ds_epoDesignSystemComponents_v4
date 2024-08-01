import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerticalAlignBottom'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 214h684v-86h-684v86zM682 470l-170-172-170 172h128v426h84v-426h128z"
        />
      </SvgIcon>
    );
  })
);

export const VerticalAlignBottom = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerticalAlignBottom'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 214h684v-86h-684v86zM682 470l-170-172-170 172h128v426h84v-426h128z"
        />
      </SvgIcon>
    );
  })
);
