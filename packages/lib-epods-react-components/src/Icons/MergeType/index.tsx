import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MergeType'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M320 682l192 192 192-192h-150v-272l-256-256-60 60 232 230v238h-150zM726 154l-146 144 60 60 146-144z"
        />
      </SvgIcon>
    );
  })
);

export const MergeType = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MergeType'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M320 682l192 192 192-192h-150v-272l-256-256-60 60 232 230v238h-150zM726 154l-146 144 60 60 146-144z"
        />
      </SvgIcon>
    );
  })
);
