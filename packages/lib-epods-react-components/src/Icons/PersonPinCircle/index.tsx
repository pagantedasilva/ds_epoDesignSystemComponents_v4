import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PersonPinCircle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 426c72 0 134 36 170 92 0 56-114 88-170 88s-170-32-170-88c36-56 98-92 170-92zM512 854c-46 0-86-40-86-86 0-48 40-86 86-86s86 38 86 86c0 46-40 86-86 86zM512 938c164 0 298-134 298-298 0-224-298-554-298-554s-298 330-298 554c0 164 134 298 298 298z"
        />
      </SvgIcon>
    );
  })
);

export const PersonPinCircle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PersonPinCircle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 426c72 0 134 36 170 92 0 56-114 88-170 88s-170-32-170-88c36-56 98-92 170-92zM512 854c-46 0-86-40-86-86 0-48 40-86 86-86s86 38 86 86c0 46-40 86-86 86zM512 938c164 0 298-134 298-298 0-224-298-554-298-554s-298 330-298 554c0 164 134 298 298 298z"
        />
      </SvgIcon>
    );
  })
);
