import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddToQueue'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 598v-86h-128v-128h-84v128h-128v86h128v128h84v-128h128zM896 298v512h-768v-512h768zM896 896c46 0 86-38 86-86l-2-512c0-46-38-84-84-84h-214v-86h-340v86h-214c-48 0-86 38-86 84v512c0 48 38 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const AddToQueue = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddToQueue'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 598v-86h-128v-128h-84v128h-128v86h128v128h84v-128h128zM896 298v512h-768v-512h768zM896 896c46 0 86-38 86-86l-2-512c0-46-38-84-84-84h-214v-86h-340v86h-214c-48 0-86 38-86 84v512c0 48 38 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
