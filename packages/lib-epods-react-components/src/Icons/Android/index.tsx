import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Android'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 810v44h-42v-44h42zM426 810v44h-42v-44h42zM662 932c64-46 106-122 106-206h-512c0 84 40 160 104 206l-56 56c-8 8-8 22 0 30s22 8 30 0l64-64c34 18 74 28 114 28s78-10 112-28l64 64c8 8 22 8 30 0s8-22 0-30zM874 682c36 0 64-28 64-64v-298c0-36-28-64-64-64s-64 28-64 64v298c0 36 28 64 64 64zM150 682c36 0 64-28 64-64v-298c0-36-28-64-64-64s-64 28-64 64v298c0 36 28 64 64 64zM256 256v426h512v-426c0-24-18-42-42-42h-44v-150c0-36-28-64-64-64s-64 28-64 64v150h-84v-150c0-36-28-64-64-64s-64 28-64 64v150h-44c-24 0-42 18-42 42z"
        />
      </SvgIcon>
    );
  })
);

export const Android = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Android'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 810v44h-42v-44h42zM426 810v44h-42v-44h42zM662 932c64-46 106-122 106-206h-512c0 84 40 160 104 206l-56 56c-8 8-8 22 0 30s22 8 30 0l64-64c34 18 74 28 114 28s78-10 112-28l64 64c8 8 22 8 30 0s8-22 0-30zM874 682c36 0 64-28 64-64v-298c0-36-28-64-64-64s-64 28-64 64v298c0 36 28 64 64 64zM150 682c36 0 64-28 64-64v-298c0-36-28-64-64-64s-64 28-64 64v298c0 36 28 64 64 64zM256 256v426h512v-426c0-24-18-42-42-42h-44v-150c0-36-28-64-64-64s-64 28-64 64v150h-84v-150c0-36-28-64-64-64s-64 28-64 64v150h-44c-24 0-42 18-42 42z"
        />
      </SvgIcon>
    );
  })
);
