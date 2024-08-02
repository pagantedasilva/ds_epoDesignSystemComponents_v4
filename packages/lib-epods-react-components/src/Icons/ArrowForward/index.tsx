import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowForward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 854l342-342-342-342-60 60 238 240h-520v84h520l-238 240z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowForward = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowForward'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 854l342-342-342-342-60 60 238 240h-520v84h520l-238 240z"
        />
      </SvgIcon>
    );
  })
);
