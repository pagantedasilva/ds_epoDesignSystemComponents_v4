import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Face'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342 0 34-6 66-14 96-30-8-62-10-96-10-144 0-270 70-348 180-42-102-124-186-224-230-2-12-2-24-2-36 0-188 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM640 522c30 0 54-22 54-52s-24-54-54-54-54 24-54 54 24 52 54 52zM384 522c30 0 54-22 54-52s-24-54-54-54-54 24-54 54 24 52 54 52z"
        />
      </SvgIcon>
    );
  })
);

export const Face = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Face'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342 0 34-6 66-14 96-30-8-62-10-96-10-144 0-270 70-348 180-42-102-124-186-224-230-2-12-2-24-2-36 0-188 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM640 522c30 0 54-22 54-52s-24-54-54-54-54 24-54 54 24 52 54 52zM384 522c30 0 54-22 54-52s-24-54-54-54-54 24-54 54 24 52 54 52z"
        />
      </SvgIcon>
    );
  })
);
