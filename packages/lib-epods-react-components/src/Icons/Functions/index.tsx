import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Functions'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854v-128h-298l212-214-212-214h298v-128h-512v86l278 256-278 256v86h512z"
        />
      </SvgIcon>
    );
  })
);

export const Functions = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Functions'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 854v-128h-298l212-214-212-214h298v-128h-512v86l278 256-278 256v86h512z"
        />
      </SvgIcon>
    );
  })
);
