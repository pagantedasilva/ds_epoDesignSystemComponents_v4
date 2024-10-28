import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Compare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-212v384l212-256v554h-212v86h212zM426 256v256l-212-256h212zM426 896v86h86v-940h-86v86h-212c-46 0-86 40-86 86v596c0 46 40 86 86 86h212z"
        />
      </SvgIcon>
    );
  })
);

export const Compare = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Compare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-212v384l212-256v554h-212v86h212zM426 256v256l-212-256h212zM426 896v86h86v-940h-86v86h-212c-46 0-86 40-86 86v596c0 46 40 86 86 86h212z"
        />
      </SvgIcon>
    );
  })
);
