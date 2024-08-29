import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FontSize'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 170.667v554.667h-213.333v128h554.667v-128h-213.333v-554.667h-128zM213.333 170.667v341.333h-128v128h384v-128h-128v-341.333h-128z"
        />
      </SvgIcon>
    );
  })
);

export const FontSize = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FontSize'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 170.667v554.667h-213.333v128h554.667v-128h-213.333v-554.667h-128zM213.333 170.667v341.333h-128v128h384v-128h-128v-341.333h-128z"
        />
      </SvgIcon>
    );
  })
);
