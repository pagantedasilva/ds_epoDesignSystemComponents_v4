import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ConfirmationNumber'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 662v84h-84v-84h84zM554 470v84h-84v-84h84zM554 278v84h-84v-84h84zM938 598c-46 0-84-40-84-86s38-86 84-86v-170c0-46-38-86-84-86h-684c-46 0-84 40-84 86v170c48 0 84 40 84 86s-38 86-84 86v170c0 48 38 86 84 86h684c46 0 84-38 84-86v-170z"
        />
      </SvgIcon>
    );
  })
);

export const ConfirmationNumber = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ConfirmationNumber'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 662v84h-84v-84h84zM554 470v84h-84v-84h84zM554 278v84h-84v-84h84zM938 598c-46 0-84-40-84-86s38-86 84-86v-170c0-46-38-86-84-86h-684c-46 0-84 40-84 86v170c48 0 84 40 84 86s-38 86-84 86v170c0 48 38 86 84 86h684c46 0 84-38 84-86v-170z"
        />
      </SvgIcon>
    );
  })
);
