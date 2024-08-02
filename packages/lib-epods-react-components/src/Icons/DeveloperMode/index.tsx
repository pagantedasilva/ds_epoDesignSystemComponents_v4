import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeveloperMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v84h84v-170c0-46-38-86-84-86h-428c-46 0-84 40-84 86v170h84v-84h428zM426 376l-60-60-196 196 196 196 60-60-134-136zM658 316l-60 60 134 136-134 136 60 60 196-196zM298 810v-84h-84v170c0 46 38 86 84 86l428-2c46 0 84-38 84-84v-170h-84v84h-428z"
        />
      </SvgIcon>
    );
  })
);

export const DeveloperMode = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeveloperMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 214v84h84v-170c0-46-38-86-84-86h-428c-46 0-84 40-84 86v170h84v-84h428zM426 376l-60-60-196 196 196 196 60-60-134-136zM658 316l-60 60 134 136-134 136 60 60 196-196zM298 810v-84h-84v170c0 46 38 86 84 86l428-2c46 0 84-38 84-84v-170h-84v84h-428z"
        />
      </SvgIcon>
    );
  })
);
