import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Delete'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 854v-86h-596v86h148l44 42h212l44-42h148zM256 214v512h512v-512c0-46-40-86-86-86h-340c-46 0-86 40-86 86z"
        />
      </SvgIcon>
    );
  })
);

export const Delete = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Delete'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 854v-86h-596v86h148l44 42h212l44-42h148zM256 214v512h512v-512c0-46-40-86-86-86h-340c-46 0-86 40-86 86z"
        />
      </SvgIcon>
    );
  })
);
