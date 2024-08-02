import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Explore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M606 418l162 350-350-162-162-350zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM512 558c26 0 46-20 46-46s-20-46-46-46-46 20-46 46 20 46 46 46z"
        />
      </SvgIcon>
    );
  })
);

export const Explore = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Explore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M606 418l162 350-350-162-162-350zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426zM512 558c26 0 46-20 46-46s-20-46-46-46-46 20-46 46 20 46 46 46z"
        />
      </SvgIcon>
    );
  })
);
