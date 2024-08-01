import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Adb'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640c24 0 42 18 42 42s-18 44-42 44-42-20-42-44 18-42 42-42zM384 640c24 0 42 18 42 42s-18 44-42 44-42-20-42-44 18-42 42-42zM688 838c74-54 122-142 122-240v-44h-596v44c0 98 48 186 122 240l-90 90 36 34 98-98c40 20 84 32 132 32s92-12 132-32l98 98 36-34zM214 342v170h596v-170c0-166-132-300-298-300s-298 134-298 300z"
        />
      </SvgIcon>
    );
  })
);

export const Adb = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Adb'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 640c24 0 42 18 42 42s-18 44-42 44-42-20-42-44 18-42 42-42zM384 640c24 0 42 18 42 42s-18 44-42 44-42-20-42-44 18-42 42-42zM688 838c74-54 122-142 122-240v-44h-596v44c0 98 48 186 122 240l-90 90 36 34 98-98c40 20 84 32 132 32s92-12 132-32l98 98 36-34zM214 342v170h596v-170c0-166-132-300-298-300s-298 134-298 300z"
        />
      </SvgIcon>
    );
  })
);
