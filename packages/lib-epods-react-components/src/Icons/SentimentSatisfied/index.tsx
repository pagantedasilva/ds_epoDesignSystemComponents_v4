import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentSatisfied'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 342c64 0 118 34 148 84h70c-34-88-118-148-218-148s-184 60-218 148h70c30-50 84-84 148-84zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM298 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64zM598 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64z"
        />
      </SvgIcon>
    );
  })
);

export const SentimentSatisfied = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentSatisfied'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 342c64 0 118 34 148 84h70c-34-88-118-148-218-148s-184 60-218 148h70c30-50 84-84 148-84zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM298 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64zM598 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64z"
        />
      </SvgIcon>
    );
  })
);
