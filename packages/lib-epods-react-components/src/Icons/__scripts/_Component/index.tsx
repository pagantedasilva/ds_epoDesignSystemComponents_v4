import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PLACEHOLDERICON'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="PLACEHOLDERSVG" />
      </SvgIcon>
    );
  })
);

export const PLACEHOLDERICON = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PLACEHOLDERICON'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="PLACEHOLDERSVG" />
      </SvgIcon>
    );
  })
);
