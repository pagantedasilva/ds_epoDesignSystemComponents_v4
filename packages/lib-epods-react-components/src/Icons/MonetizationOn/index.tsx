import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MonetizationOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M572 252c74 14 134 56 134 134 0 108-94 146-180 168s-112 46-112 82c0 40 38 70 102 70 68 0 92-32 94-80h84c-2 66-42 124-122 144v84h-114v-84c-74-16-132-62-132-136 0-88 72-130 178-156 96-22 114-56 114-92 0-26-18-68-102-68-78 0-110 36-114 80h-84c4-82 68-128 140-144v-84h114v82zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const MonetizationOn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MonetizationOn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M572 252c74 14 134 56 134 134 0 108-94 146-180 168s-112 46-112 82c0 40 38 70 102 70 68 0 92-32 94-80h84c-2 66-42 124-122 144v84h-114v-84c-74-16-132-62-132-136 0-88 72-130 178-156 96-22 114-56 114-92 0-26-18-68-102-68-78 0-110 36-114 80h-84c4-82 68-128 140-144v-84h114v82zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
