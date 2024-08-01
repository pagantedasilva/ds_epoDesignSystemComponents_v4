import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VolumeMute'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M298 640h172l212 214v-684l-212 214h-172v256z" />
      </SvgIcon>
    );
  })
);

export const VolumeMute = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VolumeMute'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M298 640h172l212 214v-684l-212 214h-172v256z" />
      </SvgIcon>
    );
  })
);
