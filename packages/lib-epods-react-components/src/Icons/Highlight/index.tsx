import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Highlight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M724 744l90 90 60-60-90-92zM150 774l60 60 90-90-60-62zM470 938h84v-128h-84v128zM256 426v214h512v-214l-128-128v-212h-256v212z"
        />
      </SvgIcon>
    );
  })
);

export const Highlight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Highlight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M724 744l90 90 60-60-90-92zM150 774l60 60 90-90-60-62zM470 938h84v-128h-84v128zM256 426v214h512v-214l-128-128v-212h-256v212z"
        />
      </SvgIcon>
    );
  })
);
