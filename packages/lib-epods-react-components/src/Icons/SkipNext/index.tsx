import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SkipNext'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M682 768h86v-512h-86v512zM256 256v512l362-256z" />
      </SvgIcon>
    );
  })
);

export const SkipNext = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SkipNext'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M682 768h86v-512h-86v512zM256 256v512l362-256z" />
      </SvgIcon>
    );
  })
);
