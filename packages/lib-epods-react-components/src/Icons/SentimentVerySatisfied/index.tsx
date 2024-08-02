import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentVerySatisfied'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 278c-100 0-184 60-218 148h436c-34-88-118-148-218-148zM378 600l-44-46-46 46 90 90 92-90-46-46zM554 600l92 90 90-90-46-46-44 46-46-46zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const SentimentVerySatisfied = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentVerySatisfied'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 278c-100 0-184 60-218 148h436c-34-88-118-148-218-148zM378 600l-44-46-46 46 90 90 92-90-46-46zM554 600l92 90 90-90-46-46-44 46-46-46zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
