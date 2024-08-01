import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Computer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 768v-426h684v426h-684zM854 256h170v-86h-1024v86h170c-46 0-84 40-84 86v426c0 46 38 86 84 86h684c46 0 84-40 84-86v-426c0-46-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);

export const Computer = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Computer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 768v-426h684v426h-684zM854 256h170v-86h-1024v86h170c-46 0-84 40-84 86v426c0 46 38 86 84 86h684c46 0 84-40 84-86v-426c0-46-38-86-84-86z"
        />
      </SvgIcon>
    );
  })
);
