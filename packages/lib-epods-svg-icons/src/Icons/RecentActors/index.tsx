import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RecentActors'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M534 298v32c0 64-128 96-192 96s-192-32-192-96v-32h384zM342 694c-52 0-96-44-96-96s44-96 96-96 96 44 96 96-44 96-96 96zM598 810c24 0 42-18 42-42v-512c0-24-18-42-42-42h-512c-24 0-44 18-44 42v512c0 24 20 42 44 42h512zM726 214v596h84v-596h-84zM896 810h86v-596h-86v596z"
        />
      </SvgIcon>
    );
  })
);

export const RecentActors = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RecentActors'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M534 298v32c0 64-128 96-192 96s-192-32-192-96v-32h384zM342 694c-52 0-96-44-96-96s44-96 96-96 96 44 96 96-44 96-96 96zM598 810c24 0 42-18 42-42v-512c0-24-18-42-42-42h-512c-24 0-44 18-44 42v512c0 24 20 42 44 42h512zM726 214v596h84v-596h-84zM896 810h86v-596h-86v596z"
        />
      </SvgIcon>
    );
  })
);
