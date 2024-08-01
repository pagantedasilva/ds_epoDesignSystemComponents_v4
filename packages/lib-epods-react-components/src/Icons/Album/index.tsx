import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Album'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 554c24 0 42-18 42-42s-18-42-42-42-42 18-42 42 18 42 42 42zM512 320c106 0 192 86 192 192s-86 192-192 192-192-86-192-192 86-192 192-192zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);

export const Album = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Album'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 554c24 0 42-18 42-42s-18-42-42-42-42 18-42 42 18 42 42 42zM512 320c106 0 192 86 192 192s-86 192-192 192-192-86-192-192 86-192 192-192zM512 938c236 0 426-190 426-426s-190-426-426-426-426 190-426 426 190 426 426 426z"
        />
      </SvgIcon>
    );
  })
);
