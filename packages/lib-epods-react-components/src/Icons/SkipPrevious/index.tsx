import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SkipPrevious'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M406 512l362 256v-512zM256 768h86v-512h-86v512z" />
      </SvgIcon>
    );
  })
);

export const SkipPrevious = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SkipPrevious'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M406 512l362 256v-512zM256 768h86v-512h-86v512z" />
      </SvgIcon>
    );
  })
);
