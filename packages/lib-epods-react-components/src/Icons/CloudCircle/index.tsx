import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CloudCircle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 342c58 0 106 48 106 106s-48 106-106 106h-22c0 94-76 172-170 172-80 0-146-56-164-130l-6 2c-70 0-128-58-128-128s58-128 128-128h362zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const CloudCircle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CloudCircle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 342c58 0 106 48 106 106s-48 106-106 106h-22c0 94-76 172-170 172-80 0-146-56-164-130l-6 2c-70 0-128-58-128-128s58-128 128-128h362zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
