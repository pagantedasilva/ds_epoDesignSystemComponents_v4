import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSplitHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M341.333 256h128v128h-384v85.333h853.333v-85.333h-384v-128h128l-170.667-170.667-170.667 170.667zM512 938.667l-170.667-170.667h128v-128h-384v-85.333h853.333v85.333h-384v128h128l-170.667 170.667z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowSplitHorizontal = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSplitHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M341.333 256h128v128h-384v85.333h853.333v-85.333h-384v-128h128l-170.667-170.667-170.667 170.667zM512 938.667l-170.667-170.667h128v-128h-384v-85.333h853.333v85.333h-384v128h128l-170.667 170.667z"
        />
      </SvgIcon>
    );
  })
);
