import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SurroundSound'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM754 270c66 66 100 154 100 242s-34 176-100 242l-62-62c50-50 76-114 76-180s-24-132-74-182zM512 342c94 0 170 76 170 170s-76 170-170 170-170-76-170-170 76-170 170-170zM332 332c-50 50-76 114-76 180s24 132 74 182l-60 60c-66-66-100-154-100-242s34-176 100-242zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);

export const SurroundSound = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SurroundSound'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM754 270c66 66 100 154 100 242s-34 176-100 242l-62-62c50-50 76-114 76-180s-24-132-74-182zM512 342c94 0 170 76 170 170s-76 170-170 170-170-76-170-170 76-170 170-170zM332 332c-50 50-76 114-76 180s24 132 74 182l-60 60c-66-66-100-154-100-242s34-176 100-242zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684z"
        />
      </SvgIcon>
    );
  })
);
