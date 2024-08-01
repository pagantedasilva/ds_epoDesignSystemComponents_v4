import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerticalAlignCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 554h684v-84h-684v84zM682 810l-170-170-170 170h128v172h84v-172h128zM342 214l170 170 170-170h-128v-172h-84v172h-128z"
        />
      </SvgIcon>
    );
  })
);

export const VerticalAlignCenter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VerticalAlignCenter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 554h684v-84h-684v84zM682 810l-170-170-170 170h128v172h84v-172h128zM342 214l170 170 170-170h-128v-172h-84v172h-128z"
        />
      </SvgIcon>
    );
  })
);
