import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DoNotDisturbAlt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342 0 76-28 150-74 210l-478-478c60-46 134-74 210-74zM170 512c0-76 28-150 74-210l478 478c-60 46-134 74-210 74-188 0-342-154-342-342zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const DoNotDisturbAlt = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DoNotDisturbAlt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342 0 76-28 150-74 210l-478-478c60-46 134-74 210-74zM170 512c0-76 28-150 74-210l478 478c-60 46-134 74-210 74-188 0-342-154-342-342zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
