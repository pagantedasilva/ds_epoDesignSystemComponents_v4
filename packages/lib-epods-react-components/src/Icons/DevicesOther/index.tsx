import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DevicesOther'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 256v342h-170v-342h170zM938 682c22 0 44-20 44-42v-426c0-22-22-44-44-44h-256c-22 0-42 22-42 44v426c0 22 20 42 42 42h256zM470 278c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM554 512v-76c26-24 44-56 44-94s-18-72-44-96v-76h-170v76c-26 24-42 58-42 96s16 70 42 94v76h170zM128 768v-512h170v-86h-170c-46 0-86 40-86 86v512c0 46 40 86 86 86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);

export const DevicesOther = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DevicesOther'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 256v342h-170v-342h170zM938 682c22 0 44-20 44-42v-426c0-22-22-44-44-44h-256c-22 0-42 22-42 44v426c0 22 20 42 42 42h256zM470 278c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM554 512v-76c26-24 44-56 44-94s-18-72-44-96v-76h-170v76c-26 24-42 58-42 96s16 70 42 94v76h170zM128 768v-512h170v-86h-170c-46 0-86 40-86 86v512c0 46 40 86 86 86h768v-86h-768z"
        />
      </SvgIcon>
    );
  })
);
