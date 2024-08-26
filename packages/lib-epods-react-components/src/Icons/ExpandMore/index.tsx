import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExpandMore'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M708 658l60-60-256-256-256 256 60 60 196-196z" />
      </SvgIcon>
    );
  })
);

export const ExpandMore = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExpandMore'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M708 658l60-60-256-256-256 256 60 60 196-196z" />
      </SvgIcon>
    );
  })
);
