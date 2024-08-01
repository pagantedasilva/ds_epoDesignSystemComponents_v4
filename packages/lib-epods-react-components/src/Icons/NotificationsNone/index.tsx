import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotificationsNone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 298v256c0 106-64 192-170 192s-170-86-170-192v-256h340zM768 342l86-86v-42h-684v42l86 86v212c0 132 70 240 192 270v30c0 36 28 64 64 64s64-28 64-64v-30c122-30 192-140 192-270v-212zM512 86c-46 0-86 38-86 84h172c0-46-40-84-86-84z"
        />
      </SvgIcon>
    );
  })
);

export const NotificationsNone = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotificationsNone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 298v256c0 106-64 192-170 192s-170-86-170-192v-256h340zM768 342l86-86v-42h-684v42l86 86v212c0 132 70 240 192 270v30c0 36 28 64 64 64s64-28 64-64v-30c122-30 192-140 192-270v-212zM512 86c-46 0-86 38-86 84h172c0-46-40-84-86-84z"
        />
      </SvgIcon>
    );
  })
);
