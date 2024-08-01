import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlayForWork'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 426h86c0-94 76-170 170-170s170 76 170 170h86c0-142-114-256-256-256s-256 114-256 256zM470 810h84v-238h150l-192-192-192 192h150v238z"
        />
      </SvgIcon>
    );
  })
);

export const PlayForWork = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlayForWork'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 426h86c0-94 76-170 170-170s170 76 170 170h86c0-142-114-256-256-256s-256 114-256 256zM470 810h84v-238h150l-192-192-192 192h150v238z"
        />
      </SvgIcon>
    );
  })
);
