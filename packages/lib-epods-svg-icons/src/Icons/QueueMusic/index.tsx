import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'QueueMusic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 768h212v-86h-128v-384c0-70-58-128-128-128s-128 58-128 128 58 128 128 128c14 0 30-4 44-8v350zM128 342v84h342v-84h-342zM640 598v-86h-512v86h512zM640 768v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);

export const QueueMusic = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'QueueMusic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 768h212v-86h-128v-384c0-70-58-128-128-128s-128 58-128 128 58 128 128 128c14 0 30-4 44-8v350zM128 342v84h342v-84h-342zM640 598v-86h-512v86h512zM640 768v-86h-512v86h512z"
        />
      </SvgIcon>
    );
  })
);
