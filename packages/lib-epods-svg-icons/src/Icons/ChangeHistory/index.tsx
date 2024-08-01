import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChangeHistory'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 854l426-684h-852zM512 692l-272-436h544z" />
      </SvgIcon>
    );
  })
);

export const ChangeHistory = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChangeHistory'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 854l426-684h-852zM512 692l-272-436h544z" />
      </SvgIcon>
    );
  })
);
