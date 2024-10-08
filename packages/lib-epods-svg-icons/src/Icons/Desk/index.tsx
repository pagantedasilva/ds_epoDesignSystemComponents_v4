import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Desk = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Desk'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M128 768h768c23.467 0 42.667-19.2 42.667-42.667s-19.2-42.667-42.667-42.667v-469.333h-85.333v85.333h-170.667v-85.333h-85.333v469.333h-341.333v-469.333h-85.333v469.333c-23.467 0-42.667 19.2-42.667 42.667s19.2 42.667 42.667 42.667zM682.667 576v-21.333h85.333v21.333c0 11.947-9.387 21.333-21.333 21.333h-42.667c-11.947 0-21.333-9.387-21.333-21.333zM682.667 405.333v-21.333h85.333v21.333c0 11.947-9.387 21.333-21.333 21.333h-42.667c-11.947 0-21.333-9.387-21.333-21.333z" />
      </SvgIcon>
    );
  })
);
