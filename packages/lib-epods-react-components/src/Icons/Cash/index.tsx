import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cash'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 768h768v-512h-768v512zM512 640c70.692 0 128-57.308 128-128v0c0-70.692-57.308-128-128-128v0c-70.692 0-128 57.308-128 128v0c0 70.692 57.308 128 128 128v0zM298.667 682.667c0-47.128-38.205-85.333-85.333-85.333v0-170.667c47.128 0 85.333-38.205 85.333-85.333v0h426.667c0 47.128 38.205 85.333 85.333 85.333v0 170.667c-47.128 0-85.333 38.205-85.333 85.333v0h-426.667z"
        />
      </SvgIcon>
    );
  })
);

export const Cash = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Cash'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 768h768v-512h-768v512zM512 640c70.692 0 128-57.308 128-128v0c0-70.692-57.308-128-128-128v0c-70.692 0-128 57.308-128 128v0c0 70.692 57.308 128 128 128v0zM298.667 682.667c0-47.128-38.205-85.333-85.333-85.333v0-170.667c47.128 0 85.333-38.205 85.333-85.333v0h426.667c0 47.128 38.205 85.333 85.333 85.333v0 170.667c-47.128 0-85.333 38.205-85.333 85.333v0h-426.667z"
        />
      </SvgIcon>
    );
  })
);
