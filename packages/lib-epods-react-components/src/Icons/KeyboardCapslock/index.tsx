import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardCapslock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 256v86h512v-86h-512zM512 666l-196-196-60 60 256 256 256-256-60-60z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardCapslock = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardCapslock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 256v86h512v-86h-512zM512 666l-196-196-60 60 256 256 256-256-60-60z"
        />
      </SvgIcon>
    );
  })
);
