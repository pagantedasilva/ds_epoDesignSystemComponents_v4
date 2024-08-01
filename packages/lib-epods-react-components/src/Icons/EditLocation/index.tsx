import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EditLocation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M636 702c6 6 6 16 0 22l-40 40c-6 6-16 6-22 0l-30-30 62-62zM446 512l142 142-62 62-142-142v-62h62zM512 938c164 0 298-134 298-298 0-224-298-554-298-554s-298 330-298 554c0 164 134 298 298 298z"
        />
      </SvgIcon>
    );
  })
);

export const EditLocation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EditLocation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M636 702c6 6 6 16 0 22l-40 40c-6 6-16 6-22 0l-30-30 62-62zM446 512l142 142-62 62-142-142v-62h62zM512 938c164 0 298-134 298-298 0-224-298-554-298-554s-298 330-298 554c0 164 134 298 298 298z"
        />
      </SvgIcon>
    );
  })
);
