import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TriangleDropdown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M789.335 234.664l106.667 106.667v-213.333h-213.333l106.667 106.667z"
        />
      </SvgIcon>
    );
  })
);

export const TriangleDropdown = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TriangleDropdown'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M789.335 234.664l106.667 106.667v-213.333h-213.333l106.667 106.667z"
        />
      </SvgIcon>
    );
  })
);
