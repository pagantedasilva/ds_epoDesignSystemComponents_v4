import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalBar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M318 726h388l76 84h-540zM896 810l-342-384v-212h214v-86h-512v86h214v212l-342 384v86h768v-86z"
        />
      </SvgIcon>
    );
  })
);

export const LocalBar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalBar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M318 726h388l76 84h-540zM896 810l-342-384v-212h214v-86h-512v86h214v212l-342 384v86h768v-86z"
        />
      </SvgIcon>
    );
  })
);
