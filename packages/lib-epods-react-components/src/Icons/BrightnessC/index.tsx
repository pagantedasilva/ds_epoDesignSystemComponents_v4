import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessC'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 938c236 0 426-190 426-426s-190-426-426-426c-44 0-88 6-128 18 174 54 298 216 298 408s-124 354-298 408c40 12 84 18 128 18z"
        />
      </SvgIcon>
    );
  })
);

export const BrightnessC = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BrightnessC'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 938c236 0 426-190 426-426s-190-426-426-426c-44 0-88 6-128 18 174 54 298 216 298 408s-124 354-298 408c40 12 84 18 128 18z"
        />
      </SvgIcon>
    );
  })
);
