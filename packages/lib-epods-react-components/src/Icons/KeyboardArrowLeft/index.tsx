import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardArrowLeft'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M658 338l-60-60-256 256 256 256 60-60-196-196z" />
      </SvgIcon>
    );
  })
);

export const KeyboardArrowLeft = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardArrowLeft'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M658 338l-60-60-256 256 256 256 60-60-196-196z" />
      </SvgIcon>
    );
  })
);
