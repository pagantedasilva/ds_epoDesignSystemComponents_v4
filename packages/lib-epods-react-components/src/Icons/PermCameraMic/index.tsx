import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermCameraMic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 470v170c0 46-40 86-86 86s-86-40-86-86v-170c0-46 40-86 86-86s86 40 86 86zM854 810c46 0 84-38 84-84v-512c0-46-38-86-84-86h-300v90c120 20 214 126 214 252h-86c0-94-76-172-170-172s-170 78-170 172h-86c0-126 94-232 214-252v-90h-300c-46 0-84 40-84 86v512c0 46 38 84 84 84h136l78 86h256l78-86h136z"
        />
      </SvgIcon>
    );
  })
);

export const PermCameraMic = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermCameraMic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 470v170c0 46-40 86-86 86s-86-40-86-86v-170c0-46 40-86 86-86s86 40 86 86zM854 810c46 0 84-38 84-84v-512c0-46-38-86-84-86h-300v90c120 20 214 126 214 252h-86c0-94-76-172-170-172s-170 78-170 172h-86c0-126 94-232 214-252v-90h-300c-46 0-84 40-84 86v512c0 46 38 84 84 84h136l78 86h256l78-86h136z"
        />
      </SvgIcon>
    );
  })
);
