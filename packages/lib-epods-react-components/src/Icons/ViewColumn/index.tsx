import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewColumn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 810h214v-554h-214v554zM170 256v554h214v-554h-214zM426 256v554h214v-554h-214z"
        />
      </SvgIcon>
    );
  })
);

export const ViewColumn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewColumn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 810h214v-554h-214v554zM170 256v554h214v-554h-214zM426 256v554h214v-554h-214z"
        />
      </SvgIcon>
    );
  })
);
