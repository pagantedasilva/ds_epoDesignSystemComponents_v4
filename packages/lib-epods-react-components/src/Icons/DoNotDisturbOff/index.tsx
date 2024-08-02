import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DoNotDisturbOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 470h148l-86 84h-62v-84zM96 928l832-832-56-54-118 120c-68-48-152-76-242-76-236 0-426 190-426 426 0 90 28 174 76 242l-120 118zM726 554h-148l-308 308c68 48 152 76 242 76 236 0 426-190 426-426 0-90-28-174-76-242l-198 200h62v84z"
        />
      </SvgIcon>
    );
  })
);

export const DoNotDisturbOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DoNotDisturbOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 470h148l-86 84h-62v-84zM96 928l832-832-56-54-118 120c-68-48-152-76-242-76-236 0-426 190-426 426 0 90 28 174 76 242l-120 118zM726 554h-148l-308 308c68 48 152 76 242 76 236 0 426-190 426-426 0-90-28-174-76-242l-198 200h62v84z"
        />
      </SvgIcon>
    );
  })
);
