import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VolumeDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 640h170l214 214v-684l-214 214h-170v256zM790 512c0-76-44-140-108-172v344c64-32 108-96 108-172z"
        />
      </SvgIcon>
    );
  })
);

export const VolumeDown = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VolumeDown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 640h170l214 214v-684l-214 214h-170v256zM790 512c0-76-44-140-108-172v344c64-32 108-96 108-172z"
        />
      </SvgIcon>
    );
  })
);
