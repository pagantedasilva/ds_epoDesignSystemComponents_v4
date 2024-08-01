import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddLocation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 598v84h-128v128h-84v-128h-128v-84h128v-128h84v128h128zM512 938c164 0 298-134 298-298 0-224-298-554-298-554s-298 330-298 554c0 164 134 298 298 298z"
        />
      </SvgIcon>
    );
  })
);

export const AddLocation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddLocation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 598v84h-128v128h-84v-128h-128v-84h128v-128h84v128h128zM512 938c164 0 298-134 298-298 0-224-298-554-298-554s-298 330-298 554c0 164 134 298 298 298z"
        />
      </SvgIcon>
    );
  })
);
