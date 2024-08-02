import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSplitVertical'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 341.333v128h-128v-384h-85.333v853.333h85.333v-384h128v128l170.667-170.667-170.667-170.667zM85.333 512l170.667-170.667v128h128v-384h85.333v853.333h-85.333v-384h-128v128l-170.667-170.667z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowSplitVertical = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSplitVertical'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 341.333v128h-128v-384h-85.333v853.333h85.333v-384h128v128l170.667-170.667-170.667-170.667zM85.333 512l170.667-170.667v128h128v-384h85.333v853.333h-85.333v-384h-128v128l-170.667-170.667z"
        />
      </SvgIcon>
    );
  })
);
