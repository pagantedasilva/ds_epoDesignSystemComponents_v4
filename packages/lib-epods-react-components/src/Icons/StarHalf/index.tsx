import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StarHalf'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 366l160-96-42 182 142 124-188 16-72 172v-398zM938 630l-232-202 70-300-264 160-264-160 70 300-232 202 306 26 120 282 120-282z"
        />
      </SvgIcon>
    );
  })
);

export const StarHalf = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StarHalf'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 366l160-96-42 182 142 124-188 16-72 172v-398zM938 630l-232-202 70-300-264 160-264-160 70 300-232 202 306 26 120 282 120-282z"
        />
      </SvgIcon>
    );
  })
);
