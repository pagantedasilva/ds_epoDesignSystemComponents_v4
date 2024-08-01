import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Shop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 256l320 214-320 170v-384zM426 854v-86h172v86h-172zM682 768h256v-554c0-48-36-86-84-86h-684c-48 0-84 38-84 86v554h256v86c0 48 36 84 84 84h172c48 0 84-36 84-84v-86z"
        />
      </SvgIcon>
    );
  })
);

export const Shop = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Shop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 256l320 214-320 170v-384zM426 854v-86h172v86h-172zM682 768h256v-554c0-48-36-86-84-86h-684c-48 0-84 38-84 86v554h256v86c0 48 36 84 84 84h172c48 0 84-36 84-84v-86z"
        />
      </SvgIcon>
    );
  })
);
