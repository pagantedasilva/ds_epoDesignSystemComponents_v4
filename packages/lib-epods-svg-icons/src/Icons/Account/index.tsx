import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Account = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Account'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 853.333c45.265 0 88.674-17.981 120.678-49.987 32.009-32.006 49.988-75.416 49.988-120.68s-17.98-88.674-49.988-120.678c-32.004-32.009-75.413-49.988-120.678-49.988s-88.673 17.98-120.68 49.988c-32.006 32.004-49.987 75.415-49.987 120.678s17.981 88.673 49.987 120.68c32.006 32.006 75.415 49.987 120.68 49.987v0zM512 426.667c188.587 0 341.333-76.373 341.333-170.667v-85.333h-682.667v85.333c0 94.293 152.747 170.667 341.333 170.667z" />
      </SvgIcon>
    );
  })
);
