import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertEmoticon'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 278c-100 0-184 60-218 148h436c-34-88-118-148-218-148zM362 554c-36 0-64 28-64 64s28 64 64 64 64-28 64-64-28-64-64-64zM662 554c-36 0-64 28-64 64s28 64 64 64 64-28 64-64-28-64-64-64zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const InsertEmoticon = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InsertEmoticon'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 278c-100 0-184 60-218 148h436c-34-88-118-148-218-148zM362 554c-36 0-64 28-64 64s28 64 64 64 64-28 64-64-28-64-64-64zM662 554c-36 0-64 28-64 64s28 64 64 64 64-28 64-64-28-64-64-64zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
