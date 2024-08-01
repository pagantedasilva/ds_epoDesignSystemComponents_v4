import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeleteForever'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M662 854h148v-86h-596v86h148l44 42h212zM360 518l92-92-90-90 60-60 90 90 90-90 60 60-90 90 90 92-60 60-90-92-90 92zM256 214v512h512v-512c0-46-40-86-86-86h-340c-46 0-86 40-86 86z"
        />
      </SvgIcon>
    );
  })
);

export const DeleteForever = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeleteForever'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M662 854h148v-86h-596v86h148l44 42h212zM360 518l92-92-90-90 60-60 90 90 90-90 60 60-90 90 90 92-60 60-90-92-90 92zM256 214v512h512v-512c0-46-40-86-86-86h-340c-46 0-86 40-86 86z"
        />
      </SvgIcon>
    );
  })
);
