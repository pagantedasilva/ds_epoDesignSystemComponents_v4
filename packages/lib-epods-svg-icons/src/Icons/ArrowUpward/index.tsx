import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowUpward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 512l342 342 342-342-62-60-238 238v-520h-84v520l-240-238z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowUpward = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowUpward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 512l342 342 342-342-62-60-238 238v-520h-84v520l-240-238z"
        />
      </SvgIcon>
    );
  })
);
