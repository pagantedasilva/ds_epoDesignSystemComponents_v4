import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LiveHelp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M642 586c24 24 40 58 40 96 0 94-76 172-170 172s-170-78-170-172h84c0 46 40 86 86 86s86-40 86-86c0-24-10-44-26-60l-52-54c-30-32-50-74-50-120v-22h84c0 64 20 90 50 122zM554 256v86h-84v-86h84zM810 938c46 0 86-38 86-84v-598c0-46-40-86-86-86h-170l-128-128-128 128h-170c-48 0-86 40-86 86v598c0 46 38 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);

export const LiveHelp = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LiveHelp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M642 586c24 24 40 58 40 96 0 94-76 172-170 172s-170-78-170-172h84c0 46 40 86 86 86s86-40 86-86c0-24-10-44-26-60l-52-54c-30-32-50-74-50-120v-22h84c0 64 20 90 50 122zM554 256v86h-84v-86h84zM810 938c46 0 86-38 86-84v-598c0-46-40-86-86-86h-170l-128-128-128 128h-170c-48 0-86 40-86 86v598c0 46 38 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);
