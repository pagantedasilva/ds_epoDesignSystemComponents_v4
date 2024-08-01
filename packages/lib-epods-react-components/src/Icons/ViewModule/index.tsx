import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewModule'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 810h214v-256h-214v256zM426 554v256h214v-256h-214zM682 256v256h214v-256h-214zM426 256v256h214v-256h-214zM170 256v256h214v-256h-214zM170 554v256h214v-256h-214z"
        />
      </SvgIcon>
    );
  })
);

export const ViewModule = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ViewModule'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 810h214v-256h-214v256zM426 554v256h214v-256h-214zM682 256v256h214v-256h-214zM426 256v256h214v-256h-214zM170 256v256h214v-256h-214zM170 554v256h214v-256h-214z"
        />
      </SvgIcon>
    );
  })
);
