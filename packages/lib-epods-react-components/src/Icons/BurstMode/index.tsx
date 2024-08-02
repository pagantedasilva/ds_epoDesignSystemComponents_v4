import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BurstMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 298h426l-136 180-108-136-76 92zM938 810c24 0 44-18 44-42v-512c0-24-20-42-44-42h-512c-24 0-42 18-42 42v512c0 24 18 42 42 42h512zM214 810h84v-596h-84v596zM42 810h86v-596h-86v596z"
        />
      </SvgIcon>
    );
  })
);

export const BurstMode = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BurstMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 298h426l-136 180-108-136-76 92zM938 810c24 0 44-18 44-42v-512c0-24-20-42-44-42h-512c-24 0-42 18-42 42v512c0 24 18 42 42 42h512zM214 810h84v-596h-84v596zM42 810h86v-596h-86v596z"
        />
      </SvgIcon>
    );
  })
);
