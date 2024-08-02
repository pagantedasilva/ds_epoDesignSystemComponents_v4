import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PersonPin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 342v38c0 86-170 132-256 132s-256-46-256-132v-38h512zM512 798c-64 0-116-52-116-116s52-114 116-114 116 50 116 114-52 116-116 116zM810 938c46 0 86-38 86-84v-598c0-46-40-86-86-86h-170l-128-128-128 128h-170c-48 0-86 40-86 86v598c0 46 38 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);

export const PersonPin = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PersonPin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 342v38c0 86-170 132-256 132s-256-46-256-132v-38h512zM512 798c-64 0-116-52-116-116s52-114 116-114 116 50 116 114-52 116-116 116zM810 938c46 0 86-38 86-84v-598c0-46-40-86-86-86h-170l-128-128-128 128h-170c-48 0-86 40-86 86v598c0 46 38 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);
