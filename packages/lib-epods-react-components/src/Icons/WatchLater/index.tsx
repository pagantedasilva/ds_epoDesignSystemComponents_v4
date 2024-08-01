import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WatchLater'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M692 332l34 56-192 116v222h-64v-256zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const WatchLater = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WatchLater'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M692 332l34 56-192 116v222h-64v-256zM512 938c234 0 426-192 426-426s-192-426-426-426-426 192-426 426 192 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
