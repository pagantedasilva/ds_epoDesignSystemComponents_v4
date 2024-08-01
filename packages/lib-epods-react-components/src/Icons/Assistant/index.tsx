import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Assistant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M592 474l176 80-176 80-80 176-80-176-176-80 176-80 80-176zM810 938c46 0 86-38 86-84v-598c0-46-40-86-86-86h-170l-128-128-128 128h-170c-46 0-86 40-86 86v598c0 46 40 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);

export const Assistant = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Assistant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M592 474l176 80-176 80-80 176-80-176-176-80 176-80 80-176zM810 938c46 0 86-38 86-84v-598c0-46-40-86-86-86h-170l-128-128-128 128h-170c-46 0-86 40-86 86v598c0 46 40 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);
