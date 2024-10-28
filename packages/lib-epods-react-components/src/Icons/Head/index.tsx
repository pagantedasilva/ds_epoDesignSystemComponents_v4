import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Head'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554.667 896c-162.133 0-290.133-123.733-298.667-285.867l-81.067-106.667c-8.533-12.8 0-34.133 17.067-34.133h64v-128c0-46.933 38.4-85.333 85.333-85.333h42.667v-128h298.667v200.533c102.4 46.933 170.667 149.333 170.667 268.8 0 166.4-132.267 298.667-298.667 298.667z"
        />
      </SvgIcon>
    );
  })
);

export const Head = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Head'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554.667 896c-162.133 0-290.133-123.733-298.667-285.867l-81.067-106.667c-8.533-12.8 0-34.133 17.067-34.133h64v-128c0-46.933 38.4-85.333 85.333-85.333h42.667v-128h298.667v200.533c102.4 46.933 170.667 149.333 170.667 268.8 0 166.4-132.267 298.667-298.667 298.667z"
        />
      </SvgIcon>
    );
  })
);
