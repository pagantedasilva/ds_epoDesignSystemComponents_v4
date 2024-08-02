import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OfflinePin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M440 426l286 286-60 60-226-226-82 82-60-60zM726 256v86h-428v-86h428zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const OfflinePin = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OfflinePin'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M440 426l286 286-60 60-226-226-82 82-60-60zM726 256v86h-428v-86h428zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
