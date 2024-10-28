import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LastPage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768h86v-512h-86v512zM238 708l60 60 256-256-256-256-60 60 196 196z"
        />
      </SvgIcon>
    );
  })
);

export const LastPage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LastPage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768h86v-512h-86v512zM238 708l60 60 256-256-256-256-60 60 196 196z"
        />
      </SvgIcon>
    );
  })
);
