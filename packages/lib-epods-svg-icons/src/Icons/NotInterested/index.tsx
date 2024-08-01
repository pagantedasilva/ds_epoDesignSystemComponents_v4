import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotInterested'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M782 302c46 58 72 132 72 210 0 188-154 342-342 342-78 0-152-26-210-72zM512 170c78 0 152 26 210 72l-480 480c-46-58-72-132-72-210 0-188 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const NotInterested = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotInterested'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M782 302c46 58 72 132 72 210 0 188-154 342-342 342-78 0-152-26-210-72zM512 170c78 0 152 26 210 72l-480 480c-46-58-72-132-72-210 0-188 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
