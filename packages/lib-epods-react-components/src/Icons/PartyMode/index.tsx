import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PartyMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 298c118 0 214 96 214 214 0 14-2 28-4 42h-90c4-14 8-28 8-42 0-70-58-128-128-128h-170c40-52 100-86 170-86zM512 726c-118 0-214-96-214-214 0-14 2-28 4-42h90c-4 14-8 28-8 42 0 70 58 128 128 128h170c-40 52-100 86-170 86zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h136l78 84h256l78-84h136z"
        />
      </SvgIcon>
    );
  })
);

export const PartyMode = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PartyMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 298c118 0 214 96 214 214 0 14-2 28-4 42h-90c4-14 8-28 8-42 0-70-58-128-128-128h-170c40-52 100-86 170-86zM512 726c-118 0-214-96-214-214 0-14 2-28 4-42h90c-4 14-8 28-8 42 0 70 58 128 128 128h170c-40 52-100 86-170 86zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h136l78 84h256l78-84h136z"
        />
      </SvgIcon>
    );
  })
);
