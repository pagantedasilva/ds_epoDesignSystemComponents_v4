import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardTab'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 768h84v-512h-84v512zM494 708l60 60 256-256-256-256-60 60 154 154h-606v84h606z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardTab = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardTab'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 768h84v-512h-84v512zM494 708l60 60 256-256-256-256-60 60 154 154h-606v84h606z"
        />
      </SvgIcon>
    );
  })
);
