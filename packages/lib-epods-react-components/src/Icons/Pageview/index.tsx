import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pageview'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M716 248l60 60-124 124c18 30 30 64 30 102 0 106-86 192-192 192s-192-86-192-192 86-192 192-192c38 0 72 12 102 30zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684zM490 640c58 0 108-48 108-106s-50-108-108-108-106 50-106 108 48 106 106 106z"
        />
      </SvgIcon>
    );
  })
);

export const Pageview = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Pageview'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M716 248l60 60-124 124c18 30 30 64 30 102 0 106-86 192-192 192s-192-86-192-192 86-192 192-192c38 0 72 12 102 30zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684zM490 640c58 0 108-48 108-106s-50-108-108-108-106 50-106 108 48 106 106 106z"
        />
      </SvgIcon>
    );
  })
);
