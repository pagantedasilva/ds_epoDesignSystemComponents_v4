import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentNeutral'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM298 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64zM598 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64zM384 426h256v-64h-256v64z"
        />
      </SvgIcon>
    );
  })
);

export const SentimentNeutral = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentNeutral'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM298 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64zM598 618c0 36 28 64 64 64s64-28 64-64-28-64-64-64-64 28-64 64zM384 426h256v-64h-256v64z"
        />
      </SvgIcon>
    );
  })
);
