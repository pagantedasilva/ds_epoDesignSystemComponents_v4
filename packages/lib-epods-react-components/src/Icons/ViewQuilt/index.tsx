import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewQuilt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 810h470v-256h-470v256zM682 256v256h214v-256h-214zM170 256v554h214v-554h-214zM426 256v256h214v-256h-214z"
        />
      </SvgIcon>
    );
  })
);

export const ViewQuilt = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewQuilt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M426 810h470v-256h-470v256zM682 256v256h214v-256h-214zM170 256v554h214v-554h-214zM426 256v256h214v-256h-214z"
        />
      </SvgIcon>
    );
  })
);
