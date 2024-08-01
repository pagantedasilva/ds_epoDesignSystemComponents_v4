import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotificationsPaused'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 606v76h-212v-76h118l-118-146v-76h212v76h-118zM768 342l86-86v-42h-684v42l86 86v212c0 130 70 240 192 270v30c0 36 28 64 64 64s64-28 64-64v-30c122-30 192-140 192-270v-212zM512 86c-48 0-86 38-86 84h172c0-46-40-84-86-84z"
        />
      </SvgIcon>
    );
  })
);

export const NotificationsPaused = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotificationsPaused'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 606v76h-212v-76h118l-118-146v-76h212v76h-118zM768 342l86-86v-42h-684v42l86 86v212c0 130 70 240 192 270v30c0 36 28 64 64 64s64-28 64-64v-30c122-30 192-140 192-270v-212zM512 86c-48 0-86 38-86 84h172c0-46-40-84-86-84z"
        />
      </SvgIcon>
    );
  })
);
