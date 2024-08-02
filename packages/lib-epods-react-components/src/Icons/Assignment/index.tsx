import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Assignment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 640v86h-428v-86h428zM726 470v84h-428v-84h428zM598 298v86h-300v-86h300zM512 896c-24 0-42-18-42-42s18-44 42-44 42 20 42 44-18 42-42 42zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h178c18 50 64 86 120 86s102-36 120-86h178z"
        />
      </SvgIcon>
    );
  })
);

export const Assignment = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Assignment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 640v86h-428v-86h428zM726 470v84h-428v-84h428zM598 298v86h-300v-86h300zM512 896c-24 0-42-18-42-42s18-44 42-44 42 20 42 44-18 42-42 42zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-596c-46 0-86 40-86 86v596c0 46 40 86 86 86h178c18 50 64 86 120 86s102-36 120-86h178z"
        />
      </SvgIcon>
    );
  })
);
