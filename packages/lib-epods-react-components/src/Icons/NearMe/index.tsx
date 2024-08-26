import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NearMe'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M896 896l-322-768h-42l-112 292-292 112v42z" />
      </SvgIcon>
    );
  })
);

export const NearMe = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NearMe'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M896 896l-322-768h-42l-112 292-292 112v42z" />
      </SvgIcon>
    );
  })
);
