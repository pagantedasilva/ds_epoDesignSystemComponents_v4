import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Block'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342 0 78-26 152-72 210l-480-480c58-46 132-72 210-72zM170 512c0-78 26-152 72-210l480 480c-58 46-132 72-210 72-188 0-342-154-342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const Block = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Block'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342 0 78-26 152-72 210l-480-480c58-46 132-72 210-72zM170 512c0-78 26-152 72-210l480 480c-58 46-132 72-210 72-188 0-342-154-342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
