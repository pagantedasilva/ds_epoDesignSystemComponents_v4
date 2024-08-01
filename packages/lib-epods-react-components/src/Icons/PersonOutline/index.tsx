import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PersonOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 470c114 0 342-58 342-172v-128h-684v128c0 114 228 172 342 172zM512 854c94 0 170-78 170-172s-76-170-170-170-170 76-170 170 76 172 170 172zM512 388c-126 0-260-62-260-90v-46h520v46c0 28-134 90-260 90zM512 772c-50 0-90-40-90-90s40-88 90-88 90 38 90 88-40 90-90 90z"
        />
      </SvgIcon>
    );
  })
);

export const PersonOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PersonOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 470c114 0 342-58 342-172v-128h-684v128c0 114 228 172 342 172zM512 854c94 0 170-78 170-172s-76-170-170-170-170 76-170 170 76 172 170 172zM512 388c-126 0-260-62-260-90v-46h520v46c0 28-134 90-260 90zM512 772c-50 0-90-40-90-90s40-88 90-88 90 38 90 88-40 90-90 90z"
        />
      </SvgIcon>
    );
  })
);
