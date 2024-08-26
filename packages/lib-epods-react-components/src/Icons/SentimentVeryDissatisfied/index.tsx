import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentVeryDissatisfied'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 426c100 0 184-60 218-148h-436c34 88 118 148 218 148zM334 512l-46 46 46 44-46 46 46 44 44-44 46 44 46-44-46-46 46-44-46-46-46 46zM690 692l46-44-46-46 46-44-46-46-44 46-46-46-46 46 46 44-46 46 46 44 46-44zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const SentimentVeryDissatisfied = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SentimentVeryDissatisfied'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 426c100 0 184-60 218-148h-436c34 88 118 148 218 148zM334 512l-46 46 46 44-46 46 46 44 44-44 46 44 46-44-46-46 46-44-46-46-46 46zM690 692l46-44-46-46 46-44-46-46-44 46-46-46-46 46 46 44-46 46 46 44 46-44zM512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
