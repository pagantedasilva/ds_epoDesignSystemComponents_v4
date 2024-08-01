import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Grade'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 288l-264-160 70 300-232 202 306 26 120 282 120-282 306-26-232-202 70-300z"
        />
      </SvgIcon>
    );
  })
);

export const Grade = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Grade'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 288l-264-160 70 300-232 202 306 26 120 282 120-282 306-26-232-202 70-300z"
        />
      </SvgIcon>
    );
  })
);
