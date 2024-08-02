import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSplit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M479.508 554.668v267.61l-113.562-106.23-45.947 42.97 192 179.65 192-179.65-45.948-42.97-113.562 106.23v-267.61h-64.981zM544.49 469.334v-267.61l113.562 106.231 45.948-42.974-192-179.648-192 179.648 45.947 42.974 113.562-106.231v267.61h64.981z"
        />
      </SvgIcon>
    );
  })
);

export const ArrowSplit = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArrowSplit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M479.508 554.668v267.61l-113.562-106.23-45.947 42.97 192 179.65 192-179.65-45.948-42.97-113.562 106.23v-267.61h-64.981zM544.49 469.334v-267.61l113.562 106.231 45.948-42.974-192-179.648-192 179.648 45.947 42.974 113.562-106.231v267.61h64.981z"
        />
      </SvgIcon>
    );
  })
);
