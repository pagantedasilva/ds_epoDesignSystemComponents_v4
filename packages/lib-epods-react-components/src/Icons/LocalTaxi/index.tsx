import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalTaxi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 554h596l-64 192h-468zM746 342c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM278 342c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM808 768l88-256v-342c0-24-18-42-42-42h-44c-24 0-42 18-42 42v44h-512v-44c0-24-18-42-42-42h-44c-24 0-42 18-42 42v342l88 256c8 26 34 42 62 42h106v86h256v-86h106c28 0 54-16 62-42z"
        />
      </SvgIcon>
    );
  })
);

export const LocalTaxi = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalTaxi'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 554h596l-64 192h-468zM746 342c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM278 342c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM808 768l88-256v-342c0-24-18-42-42-42h-44c-24 0-42 18-42 42v44h-512v-44c0-24-18-42-42-42h-44c-24 0-42 18-42 42v342l88 256c8 26 34 42 62 42h106v86h256v-86h106c28 0 54-16 62-42z"
        />
      </SvgIcon>
    );
  })
);
