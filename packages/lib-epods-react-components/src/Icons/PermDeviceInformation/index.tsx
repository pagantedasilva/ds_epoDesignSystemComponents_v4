import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermDeviceInformation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v596h-428v-596h428zM726 980c46 0 84-38 84-84v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86zM554 554v-256h-84v256h84zM554 726v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);

export const PermDeviceInformation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermDeviceInformation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v596h-428v-596h428zM726 980c46 0 84-38 84-84v-768c0-46-38-86-84-86h-428c-46 0-84 40-84 86v768c0 46 38 86 84 86zM554 554v-256h-84v256h84zM554 726v-86h-84v86h84z"
        />
      </SvgIcon>
    );
  })
);
