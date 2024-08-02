import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 512c0 236 190 426 426 426s426-190 426-426-190-426-426-426-426 190-426 426z"
        />
      </SvgIcon>
    );
  })
);

export const BrightnessA = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 512c0 236 190 426 426 426s426-190 426-426-190-426-426-426-426 190-426 426z"
        />
      </SvgIcon>
    );
  })
);
