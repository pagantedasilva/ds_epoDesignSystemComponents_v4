import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermMedia'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 384h598l-150 192-106-128-150 192zM938 854c46 0 86-40 86-86v-426c0-46-40-86-86-86h-682c-46 0-86 40-86 86l2 512c0 46 38 84 84 84h256l86-84h340zM86 768v-598h768v-84h-768c-46 0-86 38-86 84v598h86z"
        />
      </SvgIcon>
    );
  })
);

export const PermMedia = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PermMedia'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 384h598l-150 192-106-128-150 192zM938 854c46 0 86-40 86-86v-426c0-46-40-86-86-86h-682c-46 0-86 40-86 86l2 512c0 46 38 84 84 84h256l86-84h340zM86 768v-598h768v-84h-768c-46 0-86 38-86 84v598h86z"
        />
      </SvgIcon>
    );
  })
);
