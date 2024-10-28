import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenInBrowser'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 598l170-172h-128v-256h-84v256h-128zM810 854c48 0 86-40 86-86v-512c0-46-40-86-86-86h-170v86h170v426h-596v-426h170v-86h-170c-48 0-86 40-86 86v512c0 46 38 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);

export const OpenInBrowser = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenInBrowser'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 598l170-172h-128v-256h-84v256h-128zM810 854c48 0 86-40 86-86v-512c0-46-40-86-86-86h-170v86h170v426h-596v-426h170v-86h-170c-48 0-86 40-86 86v512c0 46 38 86 86 86h596z"
        />
      </SvgIcon>
    );
  })
);
