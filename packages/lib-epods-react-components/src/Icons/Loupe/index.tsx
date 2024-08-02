import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Loupe'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426v-342c0-46-38-84-84-84h-342c-236 0-426 190-426 426s190 426 426 426zM554 726v-172h172v-84h-172v-172h-84v172h-172v84h172v172h84z"
        />
      </SvgIcon>
    );
  })
);

export const Loupe = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Loupe'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c188 0 342 154 342 342s-154 342-342 342-342-154-342-342 154-342 342-342zM512 938c236 0 426-190 426-426v-342c0-46-38-84-84-84h-342c-236 0-426 190-426 426s190 426 426 426zM554 726v-172h172v-84h-172v-172h-84v172h-172v84h172v172h84z"
        />
      </SvgIcon>
    );
  })
);
